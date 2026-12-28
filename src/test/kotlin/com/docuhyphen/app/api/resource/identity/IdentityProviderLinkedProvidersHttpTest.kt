package com.docuhyphen.app.api.resource.identity

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import jakarta.inject.Inject
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class IdentityProviderLinkedProvidersHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    @Test
    fun `listing providers adds the password sign-in link of a password account once`()
    {
        val (userId, email) = account(password = SYNTHETIC_PASSWORD_HASH)
        val caller = InformationRequestSignedInCaller.signIn(appUsers, userId)

        repeat(2) {
            val links = linkedProviders(caller)
            assertEquals(listOf(DTO_KEYS), links.map { it.keys })
            assertEquals(listOf("INTERNAL" to email), links.map { it["provider"] to it["externalEmail"] })
        }

        assertEquals(listOf("INTERNAL|$userId|$email"), storedLinks(userId))
    }

    @Test
    fun `listing providers adds no password sign-in link to an account without a password`()
    {
        val (userId, _) = account(password = null)
        val caller = InformationRequestSignedInCaller.signIn(appUsers, userId)

        assertEquals(emptyList<Map<String, Any?>>(), linkedProviders(caller))

        assertEquals(emptyList<String>(), storedLinks(userId))
    }

    @Test
    fun `listing providers keeps an existing password sign-in link`()
    {
        val (userId, email) = account(password = SYNTHETIC_PASSWORD_HASH)
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO identity_provider_link
                    (id, app_user_id, provider, external_subject_id, external_email, created_date)
                VALUES (?, ?, 'INTERNAL', ?, ?, ?)
                """.trimIndent(),
                UUID.randomUUID(), userId, userId.toString(), "earlier-$email", Timestamp.from(Instant.now()),
            )
        }
        val caller = InformationRequestSignedInCaller.signIn(appUsers, userId)

        val links = linkedProviders(caller)

        assertEquals(listOf("INTERNAL" to "earlier-$email"), links.map { it["provider"] to it["externalEmail"] })
        assertEquals(listOf("INTERNAL|$userId|earlier-$email"), storedLinks(userId))
    }

    private fun linkedProviders(caller: InformationRequestSignedInCaller): List<Map<String, Any?>>
    {
        val response = caller.authorized().get("/auth/identity-providers")
        assertEquals(200, response.statusCode, response.body.asString())
        return response.jsonPath().getList("$")
    }

    private fun account(password: String?): Pair<UUID, String>
    {
        val userId = UUID.randomUUID()
        val email = "linked-providers-${userId.toString().take(12)}@process.test"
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
                userId, Timestamp.from(Instant.now()), email, password, password?.let { "synthetic-salt" },
            )
        }
        return userId to email
    }

    private fun storedLinks(appUserId: UUID): List<String>
    {
        dataSource.connection.use { connection ->
            connection.prepareStatement(
                """
                SELECT provider, external_subject_id, external_email FROM identity_provider_link
                WHERE app_user_id = ? ORDER BY created_date
                """.trimIndent(),
            ).use { statement ->
                statement.setObject(1, appUserId)
                statement.executeQuery().use { rows ->
                    val links = mutableListOf<String>()
                    while (rows.next())
                    {
                        links += "${rows.getString(1)}|${rows.getString(2)}|${rows.getString(3)}"
                    }
                    return links
                }
            }
        }
    }

    private companion object
    {
        const val SYNTHETIC_PASSWORD_HASH = "synthetic-password-hash"
        val DTO_KEYS = setOf("provider", "externalEmail", "createdDate")
    }
}
