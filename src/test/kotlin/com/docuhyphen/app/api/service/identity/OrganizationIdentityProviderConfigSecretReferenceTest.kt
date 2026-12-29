package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.api.OrganizationIdpConfigRequest
import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.AuthToken
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.model.entity.OrganizationIdentityProviderConfig
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityProviderConfigRepository
import com.docuhyphen.app.api.service.auth.AuthAuditService
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.subscription.OrganizationFeatureSubscriptionGuard
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.Test
import org.mockito.kotlin.any
import org.mockito.kotlin.doAnswer
import org.mockito.kotlin.mock
import org.mockito.kotlin.never
import org.mockito.kotlin.verify
import java.util.UUID

class OrganizationIdentityProviderConfigSecretReferenceTest
{
    private val organization = Organization()
    private val otherOrganization = Organization()
    private val admin = AppUser().apply { email = "admin@process.test" }
    private val ownRef = "platform/org/${organization.id}/primary"
    private val otherRef = "platform/org/${otherOrganization.id}/primary"

    private val stored = mutableListOf<OrganizationIdentityProviderConfig>()
    private val repository: OrganizationIdentityProviderConfigRepository = mock {
        on { findById(any()) } doAnswer { call -> stored.firstOrNull { it.id == call.getArgument<UUID>(0) } }
        on { findByOrganizationId(any()) } doAnswer { call ->
            stored.filter { it.organization?.id == call.getArgument<UUID>(0) }
        }
    }

    private fun service(configuredPrefix: String = "platform/org"): OrganizationIdentityProviderConfigService
    {
        val tokenContext: AuthTokenContext = mock {
            on { authToken } doAnswer { AuthToken().apply { appUser = admin } }
        }
        val roles: UserRoleService = mock {
            on { isOrgAdminIn(admin.id, organization.id) } doAnswer { true }
        }
        val lookup: OrganizationLookupService = mock {
            on { findById(organization.id) } doAnswer { organization }
        }
        val configuration: ConfigurationService = mock {
            on { getOrgIdpSecretsPrefix() } doAnswer { configuredPrefix }
        }
        return OrganizationIdentityProviderConfigService(
            repository,
            lookup,
            tokenContext,
            mock<AuthAuditService>(),
            configuration,
            roles,
            mock<OrganizationFeatureSubscriptionGuard>(),
        )
    }

    private fun request(ref: String?, provider: String = "GOOGLE") =
        OrganizationIdpConfigRequest(provider = provider, clientId = "client", clientSecretRef = ref)

    private fun create(ref: String?, provider: String = "GOOGLE", prefix: String = "platform/org") =
        service(prefix).create(organization.id.toString(), request(ref, provider), AdminApprovalContext())

    private fun update(config: OrganizationIdentityProviderConfig, ref: String?) =
        service().update(
            organization.id.toString(),
            config.id.toString(),
            request(ref),
            AdminApprovalContext(),
        )

    private fun storedConfig(ref: String) =
        OrganizationIdentityProviderConfig().also {
            it.organization = organization
            it.provider = "GOOGLE"
            it.clientId = "client"
            it.clientSecretRef = ref
            stored.add(it)
        }

    @Test
    fun `a reference under the organization's own path is accepted`()
    {
        assertEquals(ownRef, create("  $ownRef  ").clientSecretRef)
    }

    @Test
    fun `a trailing separator on the configured prefix does not change the owned path`()
    {
        assertEquals(ownRef, create(ownRef, prefix = "platform/org/").clientSecretRef)
    }

    @Test
    fun `a reference outside the organization's own path is refused and nothing is saved`()
    {
        val refused = listOf(
            otherRef,
            "platform/signing-key",
            "platform/org/shared",
            "platform/org/${organization.id}",
            "platform/org/${organization.id}/",
            "platform/org/${organization.id}-other/primary",
            "arn:aws:secretsmanager:region:account:secret:$ownRef",
        )

        refused.forEach { ref ->
            assertThrows(IllegalArgumentException::class.java, { create(ref) }, ref)
        }

        verify(repository, never()).save(any())
    }

    @Test
    fun `an internal provider configuration cannot carry another organization's reference`()
    {
        assertThrows(IllegalArgumentException::class.java) { create(otherRef, provider = "INTERNAL") }

        verify(repository, never()).save(any())
    }

    @Test
    fun `an update cannot switch to another organization's reference`()
    {
        val config = storedConfig(ownRef)

        assertThrows(IllegalArgumentException::class.java) { update(config, otherRef) }

        assertEquals(ownRef, config.clientSecretRef)
        verify(repository, never()).update(any())
    }

    @Test
    fun `an update keeps a stored reference that predates the owned path`()
    {
        val config = storedConfig("platform/org/earlier-layout")

        assertEquals("platform/org/earlier-layout", update(config, "platform/org/earlier-layout").clientSecretRef)
    }

    @Test
    fun `an update can move a stored reference onto the owned path`()
    {
        val config = storedConfig("platform/org/earlier-layout")

        assertEquals(ownRef, update(config, ownRef).clientSecretRef)
    }
}
