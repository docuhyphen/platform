package com.docuhyphen.app.api.resource.communication

import com.docuhyphen.app.api.migration.execute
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
import org.junit.jupiter.api.Test
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class CommunicationGeneralTagsHttpTest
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
                userId, now, "communication-tags-${userId.toString().take(8)}@process.test", personId,
            )
            execute(
                connection,
                """
                INSERT INTO organization_membership
                    (id, app_user_id, organization_id, status, is_primary, joined_at, created_date)
                VALUES (?, ?, ?, 'ACTIVE', TRUE, now(), now())
                """.trimIndent(),
                UUID.randomUUID(), userId, organizationId,
            )
        }
        return OrganizationMember(organizationId, userId)
    }

    private fun storedCommunication(ownerId: UUID, storedTags: String): UUID
    {
        val communicationId = UUID.randomUUID()
        val now = Timestamp.from(Instant.now())
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO communication
                    (id, name, scope, organization_id, created_by_app_user_id, subject, body, general_tags,
                     created_at, updated_at)
                VALUES (?, 'Stored Communication', 'PERSONAL', NULL, ?, 'Subject', 'Body', ?, ?, ?)
                """.trimIndent(),
                communicationId, ownerId, storedTags, now, now,
            )
        }
        return communicationId
    }

    private fun storedTags(communicationId: String): String? =
        dataSource.connection.use { connection ->
            queryString(connection, "SELECT general_tags FROM communication WHERE id = ?", UUID.fromString(communicationId))
        }

    private fun send(caller: InformationRequestSignedInCaller, organizationId: UUID) =
        caller.authorized()
            .header("X-Active-Organization-Id", organizationId.toString())
            .contentType(ContentType.JSON)

    private fun idsAndTags(response: Response): Map<String, List<String>> =
        response.jsonPath().getList<Map<String, Any?>>("").associate {
            @Suppress("UNCHECKED_CAST")
            (it["id"] as String) to (it["generalTags"] as List<String>)
        }

    @Test
    fun `tags are stored as JSON array text, decoded in responses and used by the tag filter`()
    {
        val member = organizationMember()
        val caller = InformationRequestSignedInCaller.signIn(appUsers, member.userId)
        val malformed = storedCommunication(member.userId, "not json").toString()
        val otherCase = storedCommunication(member.userId, """["Alpha"]""").toString()

        val created = send(caller, member.organizationId)
            .body("""{"name":"Tagged","subject":"Subject","body":"Body","generalTags":["beta","alpha","quo\"te","\u00e9"]}""")
            .post("/communications")
        val id = created.jsonPath().getString("id")
        val createdText = storedTags(id)
        val renamed = send(caller, member.organizationId).body("""{"name":"Renamed"}""").patch("/communications/$id")
        val renamedText = storedTags(id)
        val filtered = send(caller, member.organizationId).queryParam("tag", "alpha").get("/communications")
        val retagged = send(caller, member.organizationId).body("""{"generalTags":["gamma"]}""").patch("/communications/$id")
        val all = send(caller, member.organizationId).get("/communications")

        assertAll(
            { assertEquals(201, created.statusCode, created.asString()) },
            { assertEquals(listOf("beta", "alpha", "quo\"te", "\u00e9"), created.jsonPath().getList<String>("generalTags")) },
            { assertEquals("[\"beta\",\"alpha\",\"quo\\\"te\",\"\u00e9\"]", createdText) },
            { assertEquals(200, renamed.statusCode, renamed.asString()) },
            { assertEquals(createdText, renamedText) },
            { assertEquals(200, filtered.statusCode, filtered.asString()) },
            { assertEquals(listOf(id), idsAndTags(filtered).keys.toList()) },
            { assertEquals(200, retagged.statusCode, retagged.asString()) },
            { assertEquals(listOf("gamma"), retagged.jsonPath().getList<String>("generalTags")) },
            { assertEquals("""["gamma"]""", storedTags(id)) },
            { assertEquals(200, all.statusCode, all.asString()) },
            {
                assertEquals(
                    mapOf(id to listOf("gamma"), malformed to emptyList(), otherCase to listOf("Alpha")),
                    idsAndTags(all).filterKeys { it in setOf(id, malformed, otherCase) },
                )
            },
        )
    }
}
