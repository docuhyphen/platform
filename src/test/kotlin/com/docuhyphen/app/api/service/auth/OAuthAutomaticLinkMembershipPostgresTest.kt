package com.docuhyphen.app.api.service.auth

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.model.auth.idp.OAuthUserInfo
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.model.entity.OrganizationMembershipStatus
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import jakarta.enterprise.context.control.ActivateRequestContext
import jakarta.enterprise.inject.Instance
import jakarta.inject.Inject
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import java.sql.Connection
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
open class OAuthAutomaticLinkMembershipPostgresTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Inject
    lateinit var linkingServices: Instance<OAuthUserLinkingService>

    @Test
    @ActivateRequestContext
    open fun `a newly added member with only a temporary password is linked`()
    {
        val organizationId = organization()
        val email = account(temporaryPassword = true)
        membership(email, organizationId, OrganizationMembershipStatus.ACTIVE)

        val result = signInThroughDirectory(email, organizationId)

        assertTrue(result.linkedExistingAccount)
        assertEquals(1, externalLinkCount(email))
    }

    @Test
    @ActivateRequestContext
    open fun `an account without an active membership of that organization is not linked`()
    {
        val organizationId = organization()
        val otherOrganizationId = organization()
        val nonMember = account()
        val otherMember = account().also { membership(it, otherOrganizationId, OrganizationMembershipStatus.ACTIVE) }
        val inactiveMembers = listOf(
            OrganizationMembershipStatus.INVITED,
            OrganizationMembershipStatus.SUSPENDED,
            OrganizationMembershipStatus.LEFT,
        ).map { status -> account().also { membership(it, organizationId, status) } }

        (listOf(nonMember, otherMember) + inactiveMembers).forEach { email ->
            assertThrows<ExistingAccountNotLinkedException>(email) { signInThroughDirectory(email, organizationId) }
            assertEquals(0, externalLinkCount(email), email)
        }
    }

    private fun signInThroughDirectory(email: String, organizationId: UUID) =
        linkingServices.get().linkOrCreateUser(
            provider = IdentityProviderType.GOOGLE,
            userInfo = OAuthUserInfo(email, "subject-$email", null, null, emailVerified = true),
            trustedOrganization = Organization().apply { id = organizationId },
            fromOrganizationDirectory = true,
        )

    private fun organization(): UUID
    {
        val organizationId = UUID.randomUUID()
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO organization
                    (id, name, registration_number, is_active, verification_complete, created_date)
                VALUES (?, 'Automatic linking organization', ?, TRUE, TRUE, ?)
                """.trimIndent(),
                organizationId, "LINK-${organizationId.toString().take(8)}", Timestamp.from(Instant.now()),
            )
        }
        return organizationId
    }

    private fun account(temporaryPassword: Boolean = false): String
    {
        val userId = UUID.randomUUID()
        val email = "linking-${userId.toString().take(12)}@process.test"
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled)
                VALUES (?, TRUE, ?, ?, TRUE, FALSE, 0, 0, 'EMAIL', ?, FALSE)
                """.trimIndent(),
                userId, Timestamp.from(Instant.now()), email, temporaryPassword,
            )
        }
        return email
    }

    private fun membership(email: String, organizationId: UUID, status: OrganizationMembershipStatus)
    {
        val now = Timestamp.from(Instant.now())
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO organization_membership
                    (id, app_user_id, organization_id, status, is_primary, joined_at, created_date)
                VALUES (?, (SELECT id FROM app_user WHERE email = ?), ?, ?, FALSE, ?, ?)
                """.trimIndent(),
                UUID.randomUUID(), email, organizationId, status.name, now, now,
            )
        }
    }

    private fun externalLinkCount(email: String): Int =
        dataSource.connection.use { connection -> countExternalLinks(connection, email) }

    private fun countExternalLinks(connection: Connection, email: String): Int =
        connection.prepareStatement(
            """
            SELECT COUNT(*) FROM identity_provider_link l
            JOIN app_user u ON u.id = l.app_user_id
            WHERE u.email = ? AND l.provider <> 'INTERNAL'
            """.trimIndent(),
        ).use { statement ->
            statement.setString(1, email)
            statement.executeQuery().use { result ->
                result.next()
                result.getInt(1)
            }
        }
}
