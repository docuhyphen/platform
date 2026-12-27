package com.docuhyphen.app.api.resource.variable

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.migration.queryInt
import com.docuhyphen.app.api.migration.queryString
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.http.ContentType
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
class SequenceDefinitionCreateHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private data class OrganizationAdmin(val organizationId: UUID, val userId: UUID)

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
                userId, now, "sequence-admin-${userId.toString().take(8)}@process.test", personId,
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

    private fun create(caller: InformationRequestSignedInCaller, organizationId: UUID, body: String): Response =
        caller.authorized()
            .header("X-Active-Organization-Id", organizationId.toString())
            .header("X-Request-Id", "sequence-create-${UUID.randomUUID()}")
            .contentType(ContentType.JSON)
            .body(body)
            .post("/sequences")

    @Test
    fun `sequence keys are trimmed and uppercased and must be 1 to 64 uppercase letters, digits or underscores`()
    {
        val admin = organizationAdmin()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, admin.userId)
        val longestKey = "K".repeat(64)
        val keyFormatMessage = "Sequence key must be 1-64 uppercase alphanumeric characters or underscores"

        val blank = create(caller, admin.organizationId, """{"name":"Blank Key","key":"   "}""")
        val invalidCharacter = create(caller, admin.organizationId, """{"name":"Dash Key","key":"process-counter"}""")
        val tooLong = create(caller, admin.organizationId, """{"name":"Long Key","key":"${"K".repeat(65)}"}""")
        val longest = create(caller, admin.organizationId, """{"name":"Longest Key","key":" ${longestKey.lowercase()} "}""")
        val expanded = create(
            caller,
            admin.organizationId,
            """{"name":"Expanded Key","key":"\t\u2003stra\u00dfe_1\u2003"}""",
        )

        assertAll(
            { assertEquals(400, blank.statusCode, blank.asString()) },
            { assertEquals(keyFormatMessage, blank.jsonPath().getString("errorMessage")) },
            { assertEquals(400, invalidCharacter.statusCode, invalidCharacter.asString()) },
            { assertEquals(keyFormatMessage, invalidCharacter.jsonPath().getString("errorMessage")) },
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
                            "SELECT count(*) FROM sequence_definition WHERE organization_id = ?",
                            admin.organizationId,
                        ),
                    )
                }
            },
        )
    }

    @Test
    fun `organization admin creates a sequence and receives the normalized definition with its next value preview`()
    {
        val admin = organizationAdmin()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, admin.userId)

        val created = create(
            caller,
            admin.organizationId,
            """{"name":"  Synthetic Counter  ","key":" synthetic_counter ","padWidth":4,"prefix":"REF-","suffix":"-Z","resetPeriod":"yearly"}""",
        )
        val minimal = create(
            caller,
            admin.organizationId,
            """{"name":"Plain Counter","key":"PLAIN_COUNTER","padWidth":-3,"prefix":"  ","suffix":""}""",
        )
        val listed = caller.authorized()
            .header("X-Active-Organization-Id", admin.organizationId.toString())
            .get("/sequences")

        val body = created.jsonPath()
        val minimalBody = minimal.jsonPath()
        assertAll(
            { assertEquals(201, created.statusCode, created.asString()) },
            {
                assertEquals(
                    setOf(
                        "id", "organizationId", "name", "key", "currentValue", "padWidth", "prefix", "suffix",
                        "resetPeriod", "lastResetAt", "isActive", "createdByAppUserId", "createdAt", "previewValue",
                    ),
                    body.getMap<String, Any?>("").keys,
                )
            },
            { assertEquals(admin.organizationId.toString(), body.getString("organizationId")) },
            { assertEquals("Synthetic Counter", body.getString("name")) },
            { assertEquals("SYNTHETIC_COUNTER", body.getString("key")) },
            { assertEquals(0, body.getInt("currentValue")) },
            { assertEquals(4, body.getInt("padWidth")) },
            { assertEquals("REF-", body.getString("prefix")) },
            { assertEquals("-Z", body.getString("suffix")) },
            { assertEquals("YEARLY", body.getString("resetPeriod")) },
            { assertEquals(null, body.get<Any?>("lastResetAt")) },
            { assertEquals(true, body.getBoolean("isActive")) },
            { assertEquals(admin.userId.toString(), body.getString("createdByAppUserId")) },
            { assertTrue(body.get<Any?>("createdAt") is Number, created.asString()) },
            { assertEquals("REF-0001-Z", body.getString("previewValue")) },
            { assertEquals(201, minimal.statusCode, minimal.asString()) },
            { assertEquals(0, minimalBody.getInt("padWidth")) },
            { assertTrue(minimalBody.getMap<String, Any?>("").containsKey("prefix")) },
            { assertEquals(null, minimalBody.get<Any?>("prefix")) },
            { assertEquals(null, minimalBody.get<Any?>("suffix")) },
            { assertEquals("NEVER", minimalBody.getString("resetPeriod")) },
            { assertEquals("1", minimalBody.getString("previewValue")) },
            { assertEquals(200, listed.statusCode, listed.asString()) },
            {
                assertEquals(
                    mapOf("SYNTHETIC_COUNTER" to "REF-0001-Z", "PLAIN_COUNTER" to "1"),
                    listed.jsonPath().getList<Map<String, Any?>>("")
                        .associate { it["key"] as String to it["previewValue"] as String },
                )
            },
            {
                dataSource.connection.use { connection ->
                    assertEquals(
                        "SYNTHETIC_COUNTER|4|REF-|-Z|YEARLY|0",
                        queryString(
                            connection,
                            """
                            SELECT key || '|' || pad_width || '|' || prefix || '|' || suffix || '|' || reset_period
                                   || '|' || current_value
                            FROM sequence_definition WHERE id = ?
                            """.trimIndent(),
                            UUID.fromString(body.getString("id")),
                        ),
                    )
                }
            },
            {
                dataSource.connection.use { connection ->
                    assertEquals(
                        0,
                        queryInt(
                            connection,
                            "SELECT count(*) FROM audit_outbox WHERE actor_id = ? AND event_type_key ILIKE '%sequence%'",
                            admin.userId,
                        ),
                    )
                }
            },
        )
    }
}
