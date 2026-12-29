package com.docuhyphen.app.api.resource.identity

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.http.ContentType
import io.restassured.response.Response
import jakarta.inject.Inject
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.mindrot.jbcrypt.BCrypt
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class IdentityProviderLinkInitiationHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    @Test
    fun `initiating a second external provider is refused and the linked provider is accepted`()
    {
        val (userId, email) = account()
        insertLink(userId, IdentityProviderType.MICROSOFT, "microsoft-$userId", email)

        val refused = initiate(userId, "GOOGLE")

        assertError(refused, 409, "Already linked to Microsoft. Unlink it first.")

        val (googleUserId, googleEmail) = account()
        insertLink(googleUserId, IdentityProviderType.GOOGLE, "google-$googleUserId", googleEmail)

        val accepted = initiate(googleUserId, "google")

        assertEquals(200, accepted.statusCode, accepted.body.asString())
        val body = accepted.jsonPath().getMap<String, Any?>("$")
        assertEquals(1, body.size, accepted.body.asString())
        assertTrue(
            body.values.single().toString().startsWith("https://accounts.google.com/o/oauth2/v2/auth?client_id="),
            accepted.body.asString(),
        )
        assertEquals(listOf("MICROSOFT|microsoft-$userId"), storedLinks(userId))
        assertEquals(listOf("GOOGLE|google-$googleUserId"), storedLinks(googleUserId))
    }

    private fun initiate(userId: UUID, provider: String): Response =
        InformationRequestSignedInCaller.signIn(appUsers, userId)
            .authorized()
            .contentType(ContentType.JSON)
            .body("""{"provider":"$provider"}""")
            .post("/auth/identity-providers/link/initiation")

    private fun assertError(response: Response, status: Int, message: String)
    {
        assertEquals(status, response.statusCode, response.body.asString())
        assertEquals(
            mapOf("errorMessage" to message, "reasonCode" to null, "retryAfterSeconds" to null),
            response.jsonPath().getMap<String, Any?>("$"),
        )
    }

    private fun account(): Pair<UUID, String>
    {
        val userId = UUID.randomUUID()
        val email = "link-initiation-${userId.toString().take(12)}@process.test"
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled, password, password_salt)
                VALUES (?, TRUE, ?, ?, TRUE, FALSE, 0, 0, 'EMAIL', FALSE, FALSE, ?, ?)
                """.trimIndent(),
                userId, Timestamp.from(Instant.now()), email, BCrypt.hashpw(PASSWORD, BCrypt.gensalt()),
                "synthetic-salt",
            )
        }
        return userId to email
    }

    private fun insertLink(userId: UUID, provider: IdentityProviderType, subjectId: String, email: String)
    {
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO identity_provider_link
                    (id, app_user_id, provider, external_subject_id, external_email, created_date)
                VALUES (?, ?, ?, ?, ?, ?)
                """.trimIndent(),
                UUID.randomUUID(), userId, provider.name, subjectId, email, Timestamp.from(Instant.now()),
            )
        }
    }

    private fun storedLinks(userId: UUID): List<String>
    {
        dataSource.connection.use { connection ->
            connection.prepareStatement(
                """
                SELECT provider || '|' || external_subject_id FROM identity_provider_link
                WHERE app_user_id = ? ORDER BY created_date
                """.trimIndent(),
            ).use { statement ->
                statement.setObject(1, userId)
                statement.executeQuery().use { rows ->
                    val values = mutableListOf<String>()
                    while (rows.next())
                    {
                        values += rows.getString(1)
                    }
                    return values
                }
            }
        }
    }

    private companion object
    {
        const val PASSWORD = "Synthetic-Passw0rd!"
    }
}
