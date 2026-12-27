package com.docuhyphen.app.api.resource.communication

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.migration.queryInt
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
import org.junit.jupiter.api.Test
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class CommunicationPreviewHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    private data class OrganizationMember(val organizationId: UUID, val userId: UUID)

    private fun organizationMember(): OrganizationMember
    {
        val organizationId = UUID.randomUUID()
        val userId = UUID.randomUUID()
        val membershipId = UUID.randomUUID()
        val personId = UUID.randomUUID()
        val now = Timestamp.from(Instant.now())
        dataSource.connection.use { connection ->
            execute(
                connection,
                "INSERT INTO person (id, first_name, last_name, created_date) VALUES (?, 'Process', 'Member', now())",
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
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled, person_id)
                VALUES (?, TRUE, ?, ?, TRUE, FALSE, 0, 0, 'EMAIL', FALSE, FALSE, ?)
                """.trimIndent(),
                userId, now, "communication-preview-${userId.toString().take(8)}@process.test", personId,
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
                """
                INSERT INTO sequence_definition (organization_id, name, key, pad_width, prefix, suffix)
                VALUES (?, 'Preview Counter', 'PREVIEW_COUNTER', 3, 'P-', '-X')
                """.trimIndent(),
                organizationId,
            )
        }
        return OrganizationMember(organizationId, userId)
    }

    private fun personalCommunication(ownerId: UUID, subject: String, body: String): UUID
    {
        val communicationId = UUID.randomUUID()
        val now = Timestamp.from(Instant.now())
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO communication
                    (id, name, scope, organization_id, created_by_app_user_id, subject, body, created_at, updated_at)
                VALUES (?, 'Preview Communication', 'PERSONAL', NULL, ?, ?, ?, ?, ?)
                """.trimIndent(),
                communicationId, ownerId, subject, body, now, now,
            )
        }
        return communicationId
    }

    private fun preview(
        caller: InformationRequestSignedInCaller,
        organizationId: UUID,
        communicationId: UUID,
    ): Response =
        caller.authorized()
            .header("X-Active-Organization-Id", organizationId.toString())
            .contentType(ContentType.JSON)
            .body("""{"sampleVariables":{"NAME":"Sample Name"}}""")
            .post("/communications/$communicationId/preview")

    private fun currentValue(organizationId: UUID): Int =
        dataSource.connection.use { connection ->
            queryInt(
                connection,
                "SELECT current_value FROM sequence_definition WHERE organization_id = ? AND key = 'PREVIEW_COUNTER'",
                organizationId,
            )
        }

    @Test
    fun `preview allocates sequence values in subject then body only when the text holds the SEQ marker`()
    {
        val member = organizationMember()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, member.userId)
        val withMarker = personalCommunication(
            member.userId,
            "Ref {{SEQ:PREVIEW_COUNTER}} for {{NAME}}",
            "Body {{ SEQ:PREVIEW_COUNTER}} and {{SEQ:PREVIEW_COUNTER}}",
        )
        val spacedMarkerOnly = personalCommunication(
            member.userId,
            "Ref {{ SEQ:PREVIEW_COUNTER}}",
            "Plain {{NAME}}",
        )

        val sequenced = preview(caller, member.organizationId, withMarker)
        val valueAfterSequenced = currentValue(member.organizationId)
        val plain = preview(caller, member.organizationId, spacedMarkerOnly)

        assertAll(
            { assertEquals(200, sequenced.statusCode, sequenced.asString()) },
            { assertEquals(setOf("subject", "body", "metadata"), sequenced.jsonPath().getMap<String, Any?>("").keys) },
            { assertEquals("Ref P-001-X for Sample Name", sequenced.jsonPath().getString("subject")) },
            { assertEquals("Body P-002-X and P-003-X", sequenced.jsonPath().getString("body")) },
            { assertEquals(emptyMap<String, Any?>(), sequenced.jsonPath().getMap<String, Any?>("metadata")) },
            { assertEquals(3, valueAfterSequenced) },
            { assertEquals(200, plain.statusCode, plain.asString()) },
            { assertEquals("Ref {{ SEQ:PREVIEW_COUNTER}}", plain.jsonPath().getString("subject")) },
            { assertEquals("Plain Sample Name", plain.jsonPath().getString("body")) },
            { assertEquals(3, currentValue(member.organizationId)) },
        )
    }
}
