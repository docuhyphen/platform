package com.docuhyphen.app.api.resource.variable

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.migration.queryInt
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.http.ContentType
import io.restassured.path.json.JsonPath
import io.restassured.response.Response
import jakarta.inject.Inject
import org.junit.jupiter.api.Assertions.assertAll
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class VariableDefinitionHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private data class OrganizationAdmin(val organizationId: UUID, val userId: UUID)

    private val variableKeys = setOf(
        "id", "key", "defaultValue", "scope", "organizationId", "createdByAppUserId", "isActive", "createdAt",
    )

    private fun organizationAdmin(): OrganizationAdmin
    {
        val organizationId = UUID.randomUUID()
        val userId = UUID.randomUUID()
        val membershipId = UUID.randomUUID()
        val personId = UUID.randomUUID()
        val now = Timestamp.from(Instant.now())
        dataSource.connection.use { connection ->
            execute(
                connection,
                "INSERT INTO person (id, first_name, last_name, created_date) VALUES (?, 'Process', 'Admin', now())",
                personId,
            )
            execute(
                connection,
                """
                INSERT INTO organization (id, name, registration_number, is_active, verification_complete, created_date)
                VALUES (?, 'Process Owner', ?, TRUE, TRUE, ?)
                """.trimIndent(),
                organizationId, "REG-${organizationId.toString().take(8)}", now,
            )
            execute(
                connection,
                """
                INSERT INTO organization_subscription_policy
                    (id, organization_id, tier_code, subscription_status, created_date, updated_date)
                VALUES (?, ?, 'BUSINESS', 'ACTIVE', ?, ?)
                """.trimIndent(),
                UUID.randomUUID(), organizationId, now, now,
            )
            execute(
                connection,
                """
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled, person_id)
                VALUES (?, TRUE, ?, ?, TRUE, FALSE, 0, 0, 'EMAIL', FALSE, FALSE, ?)
                """.trimIndent(),
                userId, now, "variable-admin-${userId.toString().take(8)}@process.test", personId,
            )
            execute(
                connection,
                """
                INSERT INTO organization_membership
                    (id, app_user_id, organization_id, status, is_primary, joined_at, created_date)
                VALUES (?, ?, ?, 'ACTIVE', TRUE, now(), now())
                """.trimIndent(),
                membershipId, userId, organizationId,
            )
            execute(
                connection,
                "INSERT INTO organization_membership_role (organization_membership_id, role_name) VALUES (?, 'ORG_ADMIN')",
                membershipId,
            )
        }
        return OrganizationAdmin(organizationId, userId)
    }

    private fun insertPersonalVariable(userId: UUID, key: String, defaultValue: String?, isActive: Boolean)
    {
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO variable_definition (id, key, default_value, scope, created_by_app_user_id, is_active)
                VALUES (?, ?, ?, 'PERSONAL', ?, ?)
                """.trimIndent(),
                UUID.randomUUID(), key, defaultValue, userId, isActive,
            )
        }
    }

    private fun request(caller: InformationRequestSignedInCaller, organizationId: UUID) =
        caller.authorized()
            .header("X-Active-Organization-Id", organizationId.toString())
            .header("X-Request-Id", "variable-${UUID.randomUUID()}")
            .contentType(ContentType.JSON)

    private fun create(caller: InformationRequestSignedInCaller, organizationId: UUID, body: String): Response =
        request(caller, organizationId).body(body).post("/variables")

    private fun update(caller: InformationRequestSignedInCaller, organizationId: UUID, id: String, body: String): Response =
        request(caller, organizationId).body(body).patch("/variables/$id")

    private fun byKey(json: JsonPath, path: String): Map<String, Map<String, Any?>> =
        json.getList<Map<String, Any?>>(path).associateBy { it["key"] as String }

    @Test
    fun `organization admin creates, updates and lists organization variables with the full definition`()
    {
        val admin = organizationAdmin()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, admin.userId)

        val created = create(
            caller,
            admin.organizationId,
            """{"key":" synthetic_value ","defaultValue":"Alpha","scope":"org"}""",
        )
        val minimal = create(caller, admin.organizationId, """{"key":"PLAIN_VALUE","scope":"ORG"}""")
        val deactivated = update(caller, admin.organizationId, minimal.jsonPath().getString("id"), """{"isActive":false}""")
        val cleared = update(caller, admin.organizationId, created.jsonPath().getString("id"), """{"defaultValue":"  "}""")
        val listed = request(caller, admin.organizationId).get("/variables?scope=ORG")

        val body = created.jsonPath()
        val minimalBody = minimal.jsonPath()
        val deactivatedBody = deactivated.jsonPath()
        val clearedBody = cleared.jsonPath()
        val listedByKey = byKey(listed.jsonPath(), "")
        assertAll(
            { assertEquals(201, created.statusCode, created.asString()) },
            { assertEquals(variableKeys, body.getMap<String, Any?>("").keys) },
            { assertEquals("SYNTHETIC_VALUE", body.getString("key")) },
            { assertEquals("Alpha", body.getString("defaultValue")) },
            { assertEquals("ORG", body.getString("scope")) },
            { assertEquals(admin.organizationId.toString(), body.getString("organizationId")) },
            { assertEquals(admin.userId.toString(), body.getString("createdByAppUserId")) },
            { assertEquals(true, body.getBoolean("isActive")) },
            { assertTrue(body.get<Any?>("createdAt") is Number, created.asString()) },
            { assertEquals(201, minimal.statusCode, minimal.asString()) },
            { assertEquals(variableKeys, minimalBody.getMap<String, Any?>("").keys) },
            { assertEquals(null, minimalBody.get<Any?>("defaultValue")) },
            { assertEquals(200, deactivated.statusCode, deactivated.asString()) },
            { assertEquals(variableKeys, deactivatedBody.getMap<String, Any?>("").keys) },
            { assertEquals(false, deactivatedBody.getBoolean("isActive")) },
            { assertEquals(minimalBody.getString("id"), deactivatedBody.getString("id")) },
            { assertEquals(200, cleared.statusCode, cleared.asString()) },
            { assertEquals(null, clearedBody.get<Any?>("defaultValue")) },
            { assertEquals(true, clearedBody.getBoolean("isActive")) },
            { assertEquals(body.getLong("createdAt"), clearedBody.getLong("createdAt")) },
            { assertEquals(200, listed.statusCode, listed.asString()) },
            { assertEquals(setOf("SYNTHETIC_VALUE", "PLAIN_VALUE"), listedByKey.keys) },
            { assertEquals(variableKeys, listedByKey.getValue("PLAIN_VALUE").keys) },
            { assertEquals(false, listedByKey.getValue("PLAIN_VALUE")["isActive"]) },
            { assertEquals(null, listedByKey.getValue("SYNTHETIC_VALUE")["defaultValue"]) },
        )
    }

    @Test
    fun `variable keys are trimmed and uppercased and must be 1 to 64 uppercase letters, digits or underscores`()
    {
        val admin = organizationAdmin()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, admin.userId)
        val longestKey = "K".repeat(64)
        val keyFormatMessage = "Variable key must be 1-64 uppercase alphanumeric characters or underscores"

        val invalidCharacter = create(caller, admin.organizationId, """{"key":"process-value","scope":"ORG"}""")
        val innerSpace = create(caller, admin.organizationId, """{"key":"PROCESS VALUE","scope":"ORG"}""")
        val tooLong = create(caller, admin.organizationId, """{"key":"${"K".repeat(65)}","scope":"ORG"}""")
        val longest = create(caller, admin.organizationId, """{"key":" ${longestKey.lowercase()} ","scope":"ORG"}""")
        val expanded = create(
            caller,
            admin.organizationId,
            """{"key":"\t\u2003stra\u00dfe_1\u2003","scope":"ORG"}""",
        )

        assertAll(
            { assertEquals(400, invalidCharacter.statusCode, invalidCharacter.asString()) },
            { assertEquals(keyFormatMessage, invalidCharacter.jsonPath().getString("errorMessage")) },
            { assertEquals(400, innerSpace.statusCode, innerSpace.asString()) },
            { assertEquals(keyFormatMessage, innerSpace.jsonPath().getString("errorMessage")) },
            { assertEquals(400, tooLong.statusCode, tooLong.asString()) },
            { assertEquals(keyFormatMessage, tooLong.jsonPath().getString("errorMessage")) },
            { assertEquals(201, longest.statusCode, longest.asString()) },
            { assertEquals(longestKey, longest.jsonPath().getString("key")) },
            { assertEquals(201, expanded.statusCode, expanded.asString()) },
            { assertEquals("STRASSE_1", expanded.jsonPath().getString("key")) },
            {
                dataSource.connection.use { connection ->
                    assertEquals(
                        2,
                        queryInt(
                            connection,
                            "SELECT count(*) FROM variable_definition WHERE organization_id = ?",
                            admin.organizationId,
                        ),
                    )
                }
            },
        )
    }

    @Test
    fun `personal and available variables expose the same definition fields and available hides inactive ones`()
    {
        val admin = organizationAdmin()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, admin.userId)
        create(caller, admin.organizationId, """{"key":"SHARED_VALUE","defaultValue":"Beta","scope":"ORG"}""")
        val hidden = create(caller, admin.organizationId, """{"key":"HIDDEN_VALUE","scope":"ORG"}""")
        update(caller, admin.organizationId, hidden.jsonPath().getString("id"), """{"isActive":false}""")
        insertPersonalVariable(admin.userId, "OWN_VALUE", "Gamma", isActive = true)
        insertPersonalVariable(admin.userId, "OWN_INACTIVE", null, isActive = false)

        val personal = request(caller, admin.organizationId).get("/variables")
        val available = request(caller, admin.organizationId).get("/variables/available")

        val personalByKey = byKey(personal.jsonPath(), "")
        val availableBody = available.jsonPath()
        val availableOrg = byKey(availableBody, "org")
        val availablePersonal = byKey(availableBody, "personal")
        assertAll(
            { assertEquals(200, personal.statusCode, personal.asString()) },
            { assertEquals(setOf("OWN_VALUE", "OWN_INACTIVE"), personalByKey.keys) },
            { assertEquals(variableKeys, personalByKey.getValue("OWN_INACTIVE").keys) },
            { assertEquals("PERSONAL", personalByKey.getValue("OWN_VALUE")["scope"]) },
            { assertEquals(null, personalByKey.getValue("OWN_VALUE")["organizationId"]) },
            { assertEquals(null, personalByKey.getValue("OWN_INACTIVE")["defaultValue"]) },
            { assertEquals(false, personalByKey.getValue("OWN_INACTIVE")["isActive"]) },
            { assertEquals(200, available.statusCode, available.asString()) },
            { assertEquals(setOf("SHARED_VALUE"), availableOrg.keys) },
            { assertEquals(variableKeys, availableOrg.getValue("SHARED_VALUE").keys) },
            { assertEquals("Beta", availableOrg.getValue("SHARED_VALUE")["defaultValue"]) },
            { assertEquals(admin.organizationId.toString(), availableOrg.getValue("SHARED_VALUE")["organizationId"]) },
            { assertEquals(setOf("OWN_VALUE"), availablePersonal.keys) },
            { assertEquals(variableKeys, availablePersonal.getValue("OWN_VALUE").keys) },
            { assertEquals(null, availablePersonal.getValue("OWN_VALUE")["organizationId"]) },
            { assertEquals(admin.userId.toString(), availablePersonal.getValue("OWN_VALUE")["createdByAppUserId"]) },
        )
    }
}
