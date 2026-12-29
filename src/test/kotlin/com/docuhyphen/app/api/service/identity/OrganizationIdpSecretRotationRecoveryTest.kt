package com.docuhyphen.app.api.service.identity

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.auth.AdminApprovalContext
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.AuthToken
import com.docuhyphen.app.api.model.entity.IdentityProviderType
import com.docuhyphen.app.api.model.entity.Organization
import com.docuhyphen.app.api.model.entity.OrganizationIdentityProviderConfig
import com.docuhyphen.app.api.repository.identity.OrganizationIdentityProviderConfigRepository
import com.docuhyphen.app.api.service.auth.UserRoleService
import com.docuhyphen.app.api.service.config.AwsSecretsManagerService
import com.docuhyphen.app.api.service.config.ConfigurationService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.Test
import org.mockito.Mockito.mockStatic
import org.mockito.kotlin.any
import org.mockito.kotlin.doAnswer
import org.mockito.kotlin.doReturn
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import software.amazon.awssdk.services.secretsmanager.SecretsManagerClient
import software.amazon.awssdk.services.secretsmanager.SecretsManagerClientBuilder
import software.amazon.awssdk.services.secretsmanager.model.DescribeSecretRequest
import software.amazon.awssdk.services.secretsmanager.model.DescribeSecretResponse
import software.amazon.awssdk.services.secretsmanager.model.GetSecretValueRequest
import software.amazon.awssdk.services.secretsmanager.model.GetSecretValueResponse
import software.amazon.awssdk.services.secretsmanager.model.ListSecretVersionIdsRequest
import software.amazon.awssdk.services.secretsmanager.model.ListSecretVersionIdsResponse
import software.amazon.awssdk.services.secretsmanager.model.PutSecretValueRequest
import software.amazon.awssdk.services.secretsmanager.model.PutSecretValueResponse
import software.amazon.awssdk.services.secretsmanager.model.SecretVersionsListEntry
import software.amazon.awssdk.services.secretsmanager.model.Tag
import software.amazon.awssdk.services.secretsmanager.model.TagResourceRequest
import software.amazon.awssdk.services.secretsmanager.model.UntagResourceRequest
import software.amazon.awssdk.services.secretsmanager.model.UpdateSecretVersionStageRequest
import java.util.UUID

private const val ORIGINAL_SECRET = "original-client-secret"
private const val REPLACEMENT_SECRET = "replacement-client-secret"
private const val CURRENT = "AWSCURRENT"
private const val PREVIOUS = "AWSPREVIOUS"
private const val PHASE_TAG = "app-rotation-phase"

private class InMemorySecret(initialValue: String)
{
    private val versions = linkedMapOf("original" to initialValue)
    private val stages = mutableMapOf(CURRENT to "original")
    val tags = mutableMapOf<String, String>()
    var failStoring = false
    var failPromoting = false
    private val client: SecretsManagerClient = mock()

    fun currentValue(): String? = valueAt(CURRENT)

    private fun valueAt(stage: String): String? = stages[stage]?.let { versions[it] }

    init
    {
        doAnswer {
            DescribeSecretResponse.builder()
                .tags(tags.map { Tag.builder().key(it.key).value(it.value).build() })
                .build()
        }.whenever(client).describeSecret(any<DescribeSecretRequest>())

        doAnswer {
            ListSecretVersionIdsResponse.builder()
                .versions(
                    versions.keys.map { id ->
                        SecretVersionsListEntry.builder()
                            .versionId(id)
                            .versionStages(stages.filterValues { it == id }.keys)
                            .build()
                    }
                )
                .build()
        }.whenever(client).listSecretVersionIds(any<ListSecretVersionIdsRequest>())

        doAnswer { call ->
            val request = call.getArgument<GetSecretValueRequest>(0)
            GetSecretValueResponse.builder().secretString(valueAt(request.versionStage() ?: CURRENT)).build()
        }.whenever(client).getSecretValue(any<GetSecretValueRequest>())

        doAnswer { call ->
            check(!failStoring) { "Secret version could not be stored" }
            val request = call.getArgument<PutSecretValueRequest>(0)
            val id = request.clientRequestToken()
            versions[id] = request.secretString()
            request.versionStages().forEach { stages[it] = id }
            PutSecretValueResponse.builder().versionId(id).build()
        }.whenever(client).putSecretValue(any<PutSecretValueRequest>())

        doAnswer { call ->
            val request = call.getArgument<UpdateSecretVersionStageRequest>(0)
            check(!failPromoting || request.versionStage() != CURRENT) { "Secret version could not be promoted" }
            val holder = stages[request.versionStage()]
            stages[request.versionStage()] = request.moveToVersionId()
            if (request.versionStage() == CURRENT && holder != null && holder != request.moveToVersionId())
            {
                stages[PREVIOUS] = holder
            }
            null
        }.whenever(client).updateSecretVersionStage(any<UpdateSecretVersionStageRequest>())

        doAnswer { call ->
            call.getArgument<TagResourceRequest>(0).tags().forEach { tags[it.key()] = it.value() }
            null
        }.whenever(client).tagResource(any<TagResourceRequest>())

        doAnswer { call ->
            call.getArgument<UntagResourceRequest>(0).tagKeys().forEach { tags.remove(it) }
            null
        }.whenever(client).untagResource(any<UntagResourceRequest>())
    }

    fun use(block: () -> Unit)
    {
        val builder: SecretsManagerClientBuilder = mock()
        doReturn(builder).whenever(builder).region(any())
        doReturn(client).whenever(builder).build()
        mockStatic(SecretsManagerClient::class.java).use { statics ->
            statics.`when`<SecretsManagerClientBuilder> { SecretsManagerClient.builder() }.thenReturn(builder)
            block()
        }
    }
}

class OrganizationIdpSecretRotationRecoveryTest
{
    private val organizationId = UUID.randomUUID()
    private val config = OrganizationIdentityProviderConfig().apply {
        organization = Organization().apply { id = organizationId }
        provider = IdentityProviderType.GOOGLE.name
        clientId = "example-client"
        clientSecretRef = "example/org/one"
    }
    private val repository: OrganizationIdentityProviderConfigRepository = mock {
        on { findById(config.id) } doReturn config
    }
    private val configuration: ConfigurationService = mock {
        on { getOrgIdpSecretsRegion() } doReturn "af-south-1"
        on { getSecretsRotationOverlapHours() } doReturn 24L
        on { isSecretsRotationRollbackEnabled() } doReturn true
        on { isSecretsRotationRollbackRequireMonitorPhaseEnabled() } doReturn true
    }
    private val secrets = AwsSecretsManagerService()
    private val runtime = OrganizationIdpRuntimeCredentialService(repository, secrets, configuration, mock())
    private val lifecycle = OrganizationIdpSecretLifecycleService(
        repository,
        AuthTokenContext().apply { authToken = AuthToken().apply { appUser = AppUser() } },
        mock(),
        secrets,
        configuration,
        mock<UserRoleService> { on { isOrgAdminIn(any(), any()) } doReturn true },
        mock(),
    )

    private fun rotate(newSecret: String) = lifecycle.rotateClientSecret(
        organizationId.toString(),
        config.id.toString(),
        newSecret,
        AdminApprovalContext(),
    )

    private fun rollback() = lifecycle.rollbackClientSecretToPreviousVersion(
        organizationId.toString(),
        config.id.toString(),
        AdminApprovalContext(),
    )

    private fun activate(versionId: String) = lifecycle.activateClientSecretVersion(
        organizationId.toString(),
        config.id.toString(),
        versionId,
        AdminApprovalContext(),
    )

    private fun signInSecret() = runtime.resolve(IdentityProviderType.GOOGLE, config.id)!!.clientSecret

    @Test
    fun `sign-in keeps working when storing the new secret fails`()
    {
        val secret = InMemorySecret(ORIGINAL_SECRET)
        secret.use {
            secret.failStoring = true

            assertThrows(IllegalStateException::class.java) { rotate(REPLACEMENT_SECRET) }

            assertEquals("PREPARE", secret.tags[PHASE_TAG])
            assertEquals(ORIGINAL_SECRET, signInSecret())
        }
    }

    @Test
    fun `sign-in keeps working when promoting the new secret fails`()
    {
        val secret = InMemorySecret(ORIGINAL_SECRET)
        secret.use {
            secret.failPromoting = true

            assertThrows(IllegalStateException::class.java) { rotate(REPLACEMENT_SECRET) }

            assertEquals("VALIDATE", secret.tags[PHASE_TAG])
            assertEquals(ORIGINAL_SECRET, signInSecret())
        }
    }

    @Test
    fun `sign-in keeps working when a rollback fails`()
    {
        val secret = InMemorySecret(ORIGINAL_SECRET)
        secret.use {
            rotate(REPLACEMENT_SECRET)
            secret.failPromoting = true

            assertThrows(IllegalStateException::class.java) { rollback() }

            assertEquals("ROLLBACK", secret.tags[PHASE_TAG])
            assertEquals(REPLACEMENT_SECRET, signInSecret())
        }
    }

    @Test
    fun `a rotation can be retried after promoting the new secret failed`()
    {
        val secret = InMemorySecret(ORIGINAL_SECRET)
        secret.use {
            secret.failPromoting = true
            assertThrows(IllegalStateException::class.java) { rotate(REPLACEMENT_SECRET) }
            secret.failPromoting = false

            rotate(REPLACEMENT_SECRET)

            assertEquals("MONITOR", secret.tags[PHASE_TAG])
            assertEquals(REPLACEMENT_SECRET, signInSecret())
        }
    }

    @Test
    fun `a rotation can follow a version activation`()
    {
        val secret = InMemorySecret(ORIGINAL_SECRET)
        secret.use {
            secret.tags[PHASE_TAG] = "ACTIVATE"

            rotate(REPLACEMENT_SECRET)

            assertEquals("MONITOR", secret.tags[PHASE_TAG])
            assertEquals(REPLACEMENT_SECRET, secret.currentValue())
        }
    }

    @Test
    fun `an earlier version can be activated after a rotation`()
    {
        val secret = InMemorySecret(ORIGINAL_SECRET)
        secret.use {
            rotate(REPLACEMENT_SECRET)

            activate("original")

            assertEquals("ACTIVATE", secret.tags[PHASE_TAG])
            assertEquals(ORIGINAL_SECRET, signInSecret())
        }
    }

    @Test
    fun `a version can be activated after a rollback failed`()
    {
        val secret = InMemorySecret(ORIGINAL_SECRET)
        secret.use {
            rotate(REPLACEMENT_SECRET)
            secret.failPromoting = true
            assertThrows(IllegalStateException::class.java) { rollback() }
            secret.failPromoting = false

            activate("original")

            assertEquals("ACTIVATE", secret.tags[PHASE_TAG])
            assertEquals(ORIGINAL_SECRET, signInSecret())
        }
    }

    @Test
    fun `a disabled or retiring secret is still refused at sign-in`()
    {
        val secret = InMemorySecret(ORIGINAL_SECRET)
        secret.use {
            secret.tags[PHASE_TAG] = "RETIRE"
            assertThrows(IllegalArgumentException::class.java) { signInSecret() }

            secret.tags.remove(PHASE_TAG)
            secret.tags["app-status"] = "DISABLED"
            assertThrows(IllegalArgumentException::class.java) { signInSecret() }
        }
    }
}
