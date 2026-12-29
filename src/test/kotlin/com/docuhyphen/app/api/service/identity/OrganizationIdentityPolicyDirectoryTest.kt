package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.model.entity.OrganizationIdentityProviderConfig
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityDomainRepository
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityProviderConfigRepository
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.organization.OrganizationSeatGuard
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.util.*

class OrganizationIdentityPolicyDirectoryTest
{
    private val configurations = mock<OrganizationIdentityProviderConfigRepository>()
    private val service = OrganizationIdentityPolicyService(
        mock<OrganizationLookupService>(),
        mock<OrganizationSeatGuard>(),
        configurations,
        mock<OrganizationIdentityDomainRepository>(),
    )

    @Test
    fun `a connection names its own directory only when its tenant or workspace domain is specific`()
    {
        listOf(
            "8f3a2c10-1111-2222-3333-444455556666" to true,
            "process.test" to true,
            null to false,
            "  " to false,
            "common" to false,
            "Organizations" to false,
            "consumers" to false,
        ).forEach { (directory, expected) ->
            val configurationId = UUID.randomUUID()
            whenever(configurations.findById(configurationId))
                .thenReturn(OrganizationIdentityProviderConfig().apply { tenantId = directory })

            assertEquals(expected, service.namesOwnDirectory(configurationId), "$directory")
        }

        assertEquals(false, service.namesOwnDirectory(null))
        assertEquals(false, service.namesOwnDirectory(UUID.randomUUID()))
    }
}
