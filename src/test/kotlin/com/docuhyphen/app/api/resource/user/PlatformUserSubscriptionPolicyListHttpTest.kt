package com.docuhyphen.app.api.resource.user

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.response.Response
import jakarta.inject.Inject
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import org.junit.jupiter.api.Assertions.assertAll
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.function.Executable
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class PlatformUserSubscriptionPolicyListHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private val itemKeys = setOf(
        "appUserId", "email", "displayName", "planCode", "subscriptionStatus", "billingFrequency",
        "currentPeriodStart", "currentPeriodEnd", "gracePeriodEnd", "changeReason", "createdDate", "updatedDate",
    )

    private class Fixture(
        val token: String,
        val adminId: UUID,
        val caller: InformationRequestSignedInCaller,
        val alpha: UUID,
        val given: UUID,
        val family: UUID,
        val beta: UUID,
        val inactive: UUID,
        val ineligible: List<UUID>,
        val emailsById: Map<UUID, String>,
    )
    {
        val eligibleInOrder: List<String>
            get() = listOf(family, given, alpha, beta, inactive).map { emailsById.getValue(it) }
    }

    private fun shortId(): String = UUID.randomUUID().toString().take(8)

    private fun account(
        email: String,
        firstName: String = "Process",
        lastName: String = "Member",
        withPerson: Boolean = true,
        active: Boolean = true,
        temporary: Boolean = false,
        application: Boolean = false,
        appAdmin: Boolean = false,
    ): UUID
    {
        val userId = UUID.randomUUID()
        val personId = if (withPerson) UUID.randomUUID() else null
        val applicationId = if (application) UUID.randomUUID() else null
        dataSource.connection.use { connection ->
            if (personId != null)
            {
                execute(
                    connection,
                    "INSERT INTO person (id, first_name, last_name, created_date) VALUES (?, ?, ?, now())",
                    personId, firstName, lastName,
                )
            }
            if (applicationId != null)
            {
                execute(
                    connection,
                    """
                    INSERT INTO application (is_active, created_date, id, api_key, api_secret_hash, application_type, name)
                    VALUES (TRUE, now(), ?, ?, ?, 'SERVICE', 'Process Service')
                    """.trimIndent(),
                    applicationId, "key-$applicationId", "secret-$applicationId",
                )
            }
            execute(
                connection,
                """
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled, person_id, application_id)
                VALUES (?, ?, ?, ?, TRUE, ?, 0, 0, 'EMAIL', FALSE, FALSE, ?, ?)
                """.trimIndent(),
                userId, active, Timestamp.from(Instant.now()), email, temporary, personId, applicationId,
            )
            if (appAdmin)
            {
                execute(
                    connection,
                    "INSERT INTO app_role_assignment (id, app_user_id, role_name, granted_at, is_active) VALUES (?, ?, 'APP_ADMIN', now(), true)",
                    UUID.randomUUID(),
                    userId,
                )
            }
        }
        return userId
    }

    private fun fixture(): Fixture
    {
        val token = UUID.randomUUID().toString().replace("-", "").take(12)
        val upper = token.uppercase()
        val emails = linkedMapOf<UUID, String>()
        fun register(email: String, id: UUID): UUID = id.also { emails[it] = email }

        val adminId = account(email = "list-admin-${shortId()}@process.test", appAdmin = true)
        val alphaEmail = "list-$token-alpha@process.test"
        val givenEmail = "given-${shortId()}@process.test"
        val familyEmail = "family-${shortId()}@process.test"
        val betaEmail = "List-$upper-Beta@Process.Test"
        val inactiveEmail = "list-$token-inactive@process.test"
        val alpha = register(alphaEmail, account(email = alphaEmail))
        val given = register(givenEmail, account(email = givenEmail, firstName = "Given$upper"))
        val family = register(familyEmail, account(email = familyEmail, lastName = "Family$upper"))
        val beta = register(betaEmail, account(email = betaEmail, withPerson = false))
        val inactive = register(inactiveEmail, account(email = inactiveEmail, active = false))
        val ineligible = listOf(
            account(email = "list-$token-temporary@process.test", firstName = "Given$token", lastName = "Family$token", temporary = true),
            account(email = "list-$token-application@process.test", firstName = "Given$token", lastName = "Family$token", application = true),
            account(
                email = "list-$token-temporary-application@process.test",
                firstName = "Given$token",
                lastName = "Family$token",
                temporary = true,
                application = true,
            ),
        )
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO user_subscription_policy (id, app_user_id, plan_code, subscription_status, change_reason)
                VALUES (?, ?, 'PERSONAL', 'ACTIVE', 'Synthetic policy')
                """.trimIndent(),
                UUID.randomUUID(), alpha,
            )
        }
        return Fixture(
            token = token,
            adminId = adminId,
            caller = InformationRequestSignedInCaller.signIn(appUsers, adminId),
            alpha = alpha,
            given = given,
            family = family,
            beta = beta,
            inactive = inactive,
            ineligible = ineligible,
            emailsById = emails,
        )
    }

    private fun list(fixture: Fixture, query: String?, limit: Int? = 100, offset: Int? = null): Response
    {
        var request = fixture.caller.authorized().header("X-Request-Id", "list-${UUID.randomUUID()}")
        if (query != null) request = request.queryParam("query", query)
        if (limit != null) request = request.queryParam("limit", limit)
        if (offset != null) request = request.queryParam("offset", offset)
        return request.get("/platform/users/subscription-policies")
    }

    private fun emailsOf(response: Response): List<String> = response.jsonPath().getList("items.email")

    private fun policyRows(appUserId: UUID): List<Pair<UUID, String>> =
        dataSource.connection.use { connection ->
            connection.prepareStatement("SELECT id, plan_code FROM user_subscription_policy WHERE app_user_id = ?").use { statement ->
                statement.setObject(1, appUserId)
                statement.executeQuery().use { rows ->
                    buildList { while (rows.next()) add(rows.getObject(1, UUID::class.java) to rows.getString(2)) }
                }
            }
        }

    private fun listAuditDetails(adminId: UUID): List<Pair<String, String>> =
        dataSource.connection.use { connection ->
            connection.prepareStatement(
                "SELECT payload_json FROM audit_outbox WHERE actor_id = ? AND event_type_key = 'platform.user_subscription_policy.list'",
            ).use { statement ->
                statement.setObject(1, adminId)
                statement.executeQuery().use { rows ->
                    buildList {
                        while (rows.next())
                        {
                            val payload = Json.parseToJsonElement(rows.getString(1)).jsonObject
                            add(payload.getValue("total").jsonPrimitive.content to payload.getValue("returned").jsonPrimitive.content)
                        }
                    }.sortedWith(compareBy({ it.first }, { it.second }))
                }
            }
        }

    private fun eligibleSnapshot(): Pair<Int, List<String>>
    {
        dataSource.connection.use { connection ->
            val total = connection.prepareStatement(
                "SELECT count(*) FROM app_user WHERE is_temporary = FALSE AND application_id IS NULL",
            ).use { statement ->
                statement.executeQuery().use { rows ->
                    rows.next()
                    rows.getInt(1)
                }
            }
            val emails = connection.prepareStatement(
                "SELECT lower(email) FROM app_user WHERE is_temporary = FALSE AND application_id IS NULL ORDER BY lower(email) LIMIT 100",
            ).use { statement ->
                statement.executeQuery().use { rows -> buildList { while (rows.next()) add(rows.getString(1)) } }
            }
            return total to emails
        }
    }

    private fun page(response: Response, label: String, total: Int, limit: Int, offset: Int, emails: List<String>): List<Executable> =
        listOf(
            Executable { assertEquals(200, response.statusCode, "$label: ${response.asString()}") },
            Executable { assertEquals(setOf("total", "limit", "offset", "items"), response.jsonPath().getMap<String, Any?>("").keys, label) },
            Executable { assertEquals(total, response.jsonPath().getInt("total"), label) },
            Executable { assertEquals(limit, response.jsonPath().getInt("limit"), label) },
            Executable { assertEquals(offset, response.jsonPath().getInt("offset"), label) },
            Executable { assertEquals(emails, emailsOf(response), label) },
        )

    @Test
    fun `search matches email and names of registered individual accounts only`()
    {
        val fixture = fixture()
        val token = fixture.token
        val all = fixture.eligibleInOrder
        val email = fixture.emailsById
        val cases = listOf(
            Triple("token", token, all),
            Triple("upper case token", token.uppercase(), all),
            Triple("padded token", "  $token  ", all),
            Triple("email fragment", "$token-alpha", listOf(email.getValue(fixture.alpha))),
            Triple("first name", "given$token", listOf(email.getValue(fixture.given))),
            Triple("last name", "FAMILY$token", listOf(email.getValue(fixture.family))),
            Triple("mixed case email", "LIST-$token-BETA", listOf(email.getValue(fixture.beta))),
            Triple("underscore wildcard", "$token-al_ha", listOf(email.getValue(fixture.alpha))),
            Triple("percent wildcard", "$token%beta", listOf(email.getValue(fixture.beta))),
            Triple("temporary account", "$token-temporary", emptyList()),
            Triple("application account", "$token-application", emptyList()),
        )

        val responses = cases.map { (label, query, expected) -> Triple(label, list(fixture, query), expected) }

        val alphaItem = responses.first().second.jsonPath().getMap<String, Any?>("items[2]")
        val betaItem = responses.first().second.jsonPath().getMap<String, Any?>("items[3]")
        assertAll(
            responses.flatMap { (label, response, expected) -> page(response, label, expected.size, 100, 0, expected) } +
                listOf(
                    Executable { assertEquals(itemKeys, alphaItem.keys) },
                    Executable { assertEquals(fixture.alpha.toString(), alphaItem["appUserId"]) },
                    Executable { assertEquals("Process Member", alphaItem["displayName"]) },
                    Executable { assertEquals(itemKeys, betaItem.keys) },
                    Executable { assertEquals(null, betaItem["displayName"]) },
                ),
        )
    }

    @Test
    fun `paging keeps the total and follows the email order`()
    {
        val fixture = fixture()
        val all = fixture.eligibleInOrder

        val checks = listOf(
            Triple(0, 2, all.subList(0, 2)),
            Triple(2, 2, all.subList(2, 4)),
            Triple(4, 2, all.subList(4, 5)),
            Triple(5, 2, emptyList()),
            Triple(10, 2, emptyList()),
        ).flatMap { (offset, limit, expected) ->
            page(list(fixture, fixture.token, limit, offset), "offset $offset", all.size, limit, offset, expected)
        }
        val defaults = list(fixture, fixture.token, limit = null)

        assertAll(
            checks + page(defaults, "default limit", all.size, 50, 0, all) +
                Executable {
                    assertEquals(
                        listOf("5" to "0", "5" to "0", "5" to "1", "5" to "2", "5" to "2", "5" to "5"),
                        listAuditDetails(fixture.adminId),
                    )
                },
        )
    }

    @Test
    fun `a blank query lists and counts every registered individual account`()
    {
        val fixture = fixture()
        val (total, emails) = eligibleSnapshot()

        val responses = listOf("absent" to null, "empty" to "", "spaces" to "   ").map { (label, query) ->
            label to list(fixture, query)
        }

        assertAll(
            responses.flatMap { (label, response) ->
                listOf(
                    Executable { assertEquals(200, response.statusCode, "$label: ${response.asString()}") },
                    Executable { assertEquals(total, response.jsonPath().getInt("total"), label) },
                    Executable { assertEquals(emails, emailsOf(response).map { it.lowercase() }, label) },
                )
            },
        )
    }

    @Test
    fun `listing provisions a policy for each listed account without one`()
    {
        val fixture = fixture()
        val listed = listOf(fixture.family, fixture.given, fixture.alpha, fixture.beta, fixture.inactive)
        val alphaPolicyBefore = policyRows(fixture.alpha)

        val response = list(fixture, fixture.token)

        val items = response.jsonPath().getList<Map<String, Any?>>("items")
        assertAll(
            listOf(
                Executable { assertEquals(200, response.statusCode, response.asString()) },
                Executable { assertEquals(listed.map { it.toString() }, items.map { it["appUserId"] }) },
                Executable { assertEquals(alphaPolicyBefore, policyRows(fixture.alpha)) },
                Executable { assertEquals("PERSONAL", items[2]["planCode"]) },
                Executable { assertEquals("Synthetic policy", items[2]["changeReason"]) },
                Executable { assertEquals(listOf("5" to "5"), listAuditDetails(fixture.adminId)) },
            ) +
                listed.zip(items).map { (id, item) ->
                    Executable {
                        val rows = policyRows(id)
                        assertEquals(1, rows.size, "policy rows of $id")
                        assertEquals(rows.single().second, item["planCode"], "plan of $id")
                    }
                } +
                fixture.ineligible.map { id -> Executable { assertEquals(emptyList<Pair<UUID, String>>(), policyRows(id), "$id") } },
        )
    }
}
