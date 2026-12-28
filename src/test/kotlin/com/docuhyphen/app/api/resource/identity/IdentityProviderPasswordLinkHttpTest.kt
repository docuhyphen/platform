package com.docuhyphen.app.api.resource.identity

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.IdentityProviderLink
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.repository.identity.IdentityProviderLinkRepository
import com.docuhyphen.app.api.resource.informationrequest.InformationRequestSignedInCaller
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import com.docuhyphen.app.api.service.user.AppUserService
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusMock
import io.quarkus.test.junit.QuarkusTest
import io.restassured.http.ContentType
import io.restassured.response.Response
import jakarta.inject.Inject
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Test
import org.mockito.kotlin.any
import org.mockito.kotlin.mock
import org.mockito.kotlin.never
import org.mockito.kotlin.verify
import org.mockito.kotlin.whenever
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class IdentityProviderPasswordLinkHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var appUsers: AppUserService

    @Test
    fun `password setup adds the password sign-in link once`()
    {
        val (userId, email) = account(password = null)

        val first = setupPassword(InformationRequestSignedInCaller.signIn(appUsers, userId), FIRST_PASSWORD, null)

        assertEquals(200, first.statusCode, first.body.asString())
        assertEquals("", first.body.asString())
        assertEquals(listOf("INTERNAL|$userId|$email"), storedLinks(userId))
        val linkId = storedLinkIds(userId).single()
        val firstHash = storedPassword(userId)
        assertNotNull(firstHash)

        val second = setupPassword(
            InformationRequestSignedInCaller.signIn(appUsers, userId),
            SECOND_PASSWORD,
            FIRST_PASSWORD,
        )

        assertEquals(200, second.statusCode, second.body.asString())
        assertEquals(listOf("INTERNAL|$userId|$email"), storedLinks(userId))
        assertEquals(listOf(linkId), storedLinkIds(userId))
        assertNotEquals(firstHash, storedPassword(userId))
    }

    @Test
    fun `a failed password sign-in link fails password setup and keeps the account unchanged`()
    {
        val links = mock<IdentityProviderLinkRepository>()
        whenever(links.save(any())).thenThrow(RuntimeException("Synthetic link failure"))
        val (userId, _) = account(password = null)
        val caller = InformationRequestSignedInCaller.signIn(appUsers, userId)
        QuarkusMock.installMockForType(links, IdentityProviderLinkRepository::class.java)

        val response = setupPassword(caller, FIRST_PASSWORD, null)

        assertError(response, 500, "Failed to set up password")
        assertNull(storedPassword(userId))
        verify(links).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, userId.toString())
        verify(links).save(any())
    }

    @Test
    fun `unlinking an external provider adds the password sign-in link and removes the provider`()
    {
        val (userId, email) = account(password = SYNTHETIC_PASSWORD_HASH)
        insertExternalLinks(userId, email)
        val caller = InformationRequestSignedInCaller.signIn(appUsers, userId)

        val response = caller.authorized().delete("/auth/identity-providers/google")

        assertEquals(200, response.statusCode, response.body.asString())
        assertEquals("", response.body.asString())
        assertEquals(
            listOf("INTERNAL|$userId|$email", "MICROSOFT|microsoft-$userId|$email"),
            storedLinks(userId).sorted(),
        )
    }

    @Test
    fun `unlink refusals leave the links unchanged`()
    {
        val (passwordUserId, passwordEmail) = account(password = SYNTHETIC_PASSWORD_HASH)
        insertLink(passwordUserId, IdentityProviderType.GOOGLE, "google-$passwordUserId", passwordEmail)

        val last = InformationRequestSignedInCaller.signIn(appUsers, passwordUserId)
            .authorized().delete("/auth/identity-providers/GOOGLE")

        assertError(last, 409, "Cannot unlink the last identity provider")
        assertEquals(listOf("GOOGLE|google-$passwordUserId|$passwordEmail"), storedLinks(passwordUserId))

        val (userId, email) = account(password = null)
        insertExternalLinks(userId, email)

        val setup = InformationRequestSignedInCaller.signIn(appUsers, userId)
            .authorized().delete("/auth/identity-providers/GOOGLE")

        assertError(
            setup,
            409,
            "Set up a password via /auth/identity-providers/internal/password-setup before unlinking your external provider.",
        )
        assertEquals(
            listOf("GOOGLE|google-$userId|$email", "MICROSOFT|microsoft-$userId|$email"),
            storedLinks(userId).sorted(),
        )
    }

    @Test
    fun `a failed password sign-in link fails the unlink before the removal`()
    {
        val (userId, email) = account(password = SYNTHETIC_PASSWORD_HASH)
        val caller = InformationRequestSignedInCaller.signIn(appUsers, userId)
        val owner = AppUser().apply {
            id = userId
            this.email = email
        }
        val links = mock<IdentityProviderLinkRepository>()
        whenever(links.findAllByAppUserId(userId)).thenReturn(
            listOf(IdentityProviderType.GOOGLE, IdentityProviderType.MICROSOFT).map { linked ->
                IdentityProviderLink().apply {
                    appUser = owner
                    provider = linked
                    externalSubjectId = "${linked.name.lowercase()}-$userId"
                    externalEmail = email
                }
            },
        )
        whenever(links.save(any())).thenThrow(RuntimeException("Synthetic link failure"))
        QuarkusMock.installMockForType(links, IdentityProviderLinkRepository::class.java)

        val response = caller.authorized().delete("/auth/identity-providers/GOOGLE")

        assertError(response, 500, "Failed to unlink provider")
        verify(links).findByProviderAndExternalSubjectId(IdentityProviderType.INTERNAL, userId.toString())
        verify(links).save(any())
        verify(links, never()).deleteByProviderAndAppUserId(any(), any())
        assertEquals(SYNTHETIC_PASSWORD_HASH, storedPassword(userId))
    }

    private fun setupPassword(
        caller: InformationRequestSignedInCaller,
        password: String,
        currentPassword: String?,
    ): Response
    {
        val current = currentPassword?.let { ""","currentPassword":"$it"""" } ?: ""
        return caller.authorized()
            .contentType(ContentType.JSON)
            .body("""{"password":"$password","confirmationPassword":"$password"$current}""")
            .post("/auth/identity-providers/internal/password-setup")
    }

    private fun assertError(response: Response, status: Int, message: String)
    {
        assertEquals(status, response.statusCode, response.body.asString())
        assertEquals(
            mapOf("errorMessage" to message, "reasonCode" to null, "retryAfterSeconds" to null),
            response.jsonPath().getMap<String, Any?>("$"),
        )
    }

    private fun account(password: String?): Pair<UUID, String>
    {
        val userId = UUID.randomUUID()
        val email = "password-link-${userId.toString().take(12)}@process.test"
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

    private fun insertExternalLinks(userId: UUID, email: String)
    {
        insertLink(userId, IdentityProviderType.GOOGLE, "google-$userId", email)
        insertLink(userId, IdentityProviderType.MICROSOFT, "microsoft-$userId", email)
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

    private fun storedPassword(userId: UUID): String? = singleColumn(
        "SELECT password FROM app_user WHERE id = ?",
        userId,
    ).single()

    private fun storedLinkIds(userId: UUID): List<String?> = singleColumn(
        "SELECT id::text FROM identity_provider_link WHERE app_user_id = ? ORDER BY created_date",
        userId,
    )

    private fun storedLinks(userId: UUID): List<String> = singleColumn(
        """
        SELECT provider || '|' || external_subject_id || '|' || external_email FROM identity_provider_link
        WHERE app_user_id = ? ORDER BY created_date
        """.trimIndent(),
        userId,
    ).map { requireNotNull(it) }

    private fun singleColumn(sql: String, userId: UUID): List<String?>
    {
        dataSource.connection.use { connection ->
            connection.prepareStatement(sql).use { statement ->
                statement.setObject(1, userId)
                statement.executeQuery().use { rows ->
                    val values = mutableListOf<String?>()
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
        const val SYNTHETIC_PASSWORD_HASH = "synthetic-password-hash"
        const val FIRST_PASSWORD = "Synthetic-Passw0rd!"
        const val SECOND_PASSWORD = "Another-Synthetic-Passw0rd!"
    }
}
