package com.docuhyphen.app.api.service.user

import com.docuhyphen.app.api.interceptor.AuthTokenContext
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.model.entity.Application
import com.docuhyphen.app.api.repository.user.AppUserRepository
import com.docuhyphen.app.api.service.application.SettingsService
import com.docuhyphen.app.api.service.auth.ServiceActionAuthorizationService
import com.docuhyphen.app.api.service.auth.SignOutService
import com.docuhyphen.app.api.service.communication.EmailService
import com.docuhyphen.app.api.service.communication.EmailTemplateService
import com.docuhyphen.app.api.service.communication.OtpService
import com.docuhyphen.app.api.service.config.ConfigurationService
import com.docuhyphen.app.api.service.exchange.ExchangeRetrievalService
import com.docuhyphen.app.api.service.organization.OrganizationLookupService
import com.docuhyphen.app.api.service.subscription.SubscriptionPolicyService
import org.junit.jupiter.api.Assertions.assertSame
import org.junit.jupiter.api.Test
import org.mockito.kotlin.mock
import org.mockito.kotlin.verify
import org.mockito.kotlin.verifyNoInteractions
import org.mockito.kotlin.verifyNoMoreInteractions
import org.mockito.kotlin.whenever
import java.util.UUID

class AppUserServiceSubscriptionProvisioningTest
{
    private val appUserRepository = mock<AppUserRepository>()
    private val subscriptionPolicyService = mock<SubscriptionPolicyService>()

    private val service = AppUserService(
        appUserRepository,
        mock<OrganizationLookupService>(),
        mock<SettingsService>(),
        AuthTokenContext(),
        mock<OtpService>(),
        mock<EmailService>(),
        mock<EmailTemplateService>(),
        mock<ConfigurationService>(),
        mock<SignOutService>(),
        mock<ExchangeRetrievalService>(),
        mock<ServiceActionAuthorizationService>(),
        subscriptionPolicyService,
    )

    private fun account(temporary: Boolean = false, application: Boolean = false): AppUser = AppUser().apply {
        id = UUID.randomUUID()
        email = "provisioning-${id.toString().take(8)}@process.test"
        isTemporary = temporary
        this.application = if (application) Application() else null
    }

    private fun savedAs(input: AppUser, saved: AppUser = input): AppUser
    {
        whenever(appUserRepository.save(input)).thenReturn(saved)
        return saved
    }

    @Test
    fun `creating a registered individual account provisions its subscription policy`()
    {
        val user = account()
        savedAs(user)

        val created = service.create(user)

        assertSame(user, created)
        verify(subscriptionPolicyService).ensureUserPolicy(user.id)
        verifyNoMoreInteractions(subscriptionPolicyService)
    }

    @Test
    fun `creating a temporary or application account provisions no subscription policy`()
    {
        listOf(
            account(temporary = true),
            account(application = true),
            account(temporary = true, application = true),
        ).forEach { user ->
            savedAs(user)

            val created = service.create(user)

            assertSame(user, created)
        }

        verifyNoInteractions(subscriptionPolicyService)
    }

    @Test
    fun `provisioning is decided on the saved account`()
    {
        val registeredInput = account()
        val temporarySaved = savedAs(registeredInput, account(temporary = true))
        val applicationInput = account(application = true)
        val registeredSaved = savedAs(applicationInput, account())

        assertSame(temporarySaved, service.create(registeredInput))
        assertSame(registeredSaved, service.create(applicationInput))

        verify(subscriptionPolicyService).ensureUserPolicy(registeredSaved.id)
        verifyNoMoreInteractions(subscriptionPolicyService)
    }

    @Test
    fun `a provisioning failure does not fail account creation`()
    {
        val user = account()
        savedAs(user)
        whenever(subscriptionPolicyService.ensureUserPolicy(user.id)).thenThrow(IllegalStateException("Synthetic failure"))

        val created = service.create(user)

        assertSame(user, created)
        verify(subscriptionPolicyService).ensureUserPolicy(user.id)
    }

    @Test
    fun `provisioning an existing account follows the same eligibility`()
    {
        val registered = account()
        service.provisionSubscriptionIfRegistered(account(temporary = true))
        service.provisionSubscriptionIfRegistered(account(application = true))
        service.provisionSubscriptionIfRegistered(registered)

        verify(subscriptionPolicyService).ensureUserPolicy(registered.id)
        verifyNoMoreInteractions(subscriptionPolicyService)
        verifyNoInteractions(appUserRepository)
    }
}
