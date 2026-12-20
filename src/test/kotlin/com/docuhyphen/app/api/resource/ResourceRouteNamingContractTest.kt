package com.docuhyphen.app.api.resource

import com.docuhyphen.app.api.model.DetailedEntityToDtoTransformer
import com.docuhyphen.app.api.model.entity.AppUser
import com.docuhyphen.app.api.resource.application.operations.ApplicationScopedResourceOperations
import com.docuhyphen.app.api.resource.auth.operations.TokenRefreshResourceOperations
import com.docuhyphen.app.api.resource.user.operations.AppUserAvatarResourceOperations
import com.docuhyphen.app.api.resource.user.operations.AppUserEmailUpdateResourceOperations
import com.docuhyphen.app.api.resource.user.operations.AppUserMfaResourceOperations
import com.docuhyphen.app.api.resource.user.operations.AppUserResourceOperations
import com.docuhyphen.app.api.service.auth.ApplicationTokenBoundaryService
import com.docuhyphen.app.api.service.auth.TokenIssuanceService
import com.docuhyphen.app.api.service.config.ConfigurationService
import jakarta.ws.rs.*
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.Test
import org.mockito.kotlin.mock
import org.mockito.kotlin.whenever
import java.lang.reflect.Method
import java.nio.file.Files
import java.nio.file.Paths
import java.util.*

class ResourceRouteNamingContractTest {
    @Test
    fun `every agreed resource-based route is served with its verb`() {
        val served = servedRoutes()
        val missing = AGREED_ROUTES.filterNot { it in served }

        assertTrue(missing.isEmpty(), "Routes no operations interface serves: $missing")
    }

    @Test
    fun `app user interfaces share one class-level path so current and identified users resolve together`() {
        val roots = listOf(
            AppUserResourceOperations::class.java,
            AppUserAvatarResourceOperations::class.java,
            AppUserEmailUpdateResourceOperations::class.java,
            AppUserMfaResourceOperations::class.java,
        ).map { it.getAnnotation(Path::class.java).value }

        assertEquals(listOf("/app-users"), roots.distinct())
    }

    @Test
    fun `the refresh cookie path covers the token refresh route`() {
        val tokens = TokenIssuanceService(mock(), mock(), mock(), mock(), mock())
        val refreshRoute = routeOf(TokenRefreshResourceOperations::class.java, "refreshToken")
        val cookiePaths = listOf(
            tokens.buildRefreshTokenCookie("refresh").path,
            tokens.buildClearRefreshTokenCookie().path,
        )

        cookiePaths.forEach { cookiePath ->
            assertTrue(
                refreshRoute == cookiePath || refreshRoute.startsWith("$cookiePath/"),
                "A cookie scoped to $cookiePath is not sent to $refreshRoute",
            )
        }
    }

    @Test
    fun `avatar links name the avatar routes`() {
        val member = AppUser().apply {
            email = "member@process.test"
            avatarStorageKey = "avatars/member"
        }
        val ownAvatar = routeOf(AppUserAvatarResourceOperations::class.java, "getAvatar")
        val memberAvatar = routeOf(AppUserAvatarResourceOperations::class.java, "getUserAvatar")

        assertEquals(ownAvatar, DetailedEntityToDtoTransformer.toDto(member, emptySet(), emptySet())?.avatarUrl)
        assertEquals(
            memberAvatar.replace("{id}", member.id.toString()),
            DetailedEntityToDtoTransformer.toPublicDto(member)?.avatarUrl,
        )
    }

    @Test
    fun `an application token reaches each application route only with the scope of that route`() {
        val configuration = mock<ConfigurationService>()
        whenever(configuration.getApplicationTokenAllowedEndpointPrefixes()).thenReturn(shippedApplicationPrefixes())
        whenever(configuration.getApplicationTokenIntegrationScope()).thenReturn(INTEGRATION_SCOPE)
        whenever(configuration.getApplicationTokenServiceScope()).thenReturn(SERVICE_SCOPE)
        whenever(configuration.getApplicationTokenRequiredScope()).thenReturn(GENERAL_SCOPE)
        val boundary = ApplicationTokenBoundaryService(configuration)
        val integration = routeOf(ApplicationScopedResourceOperations::class.java, "integrationPing")
        val service = routeOf(ApplicationScopedResourceOperations::class.java, "servicePing")

        assertTrue(boundary.isApplicationTokenAllowedForPath(integration, setOf(INTEGRATION_SCOPE)))
        assertFalse(boundary.isApplicationTokenAllowedForPath(integration, setOf(SERVICE_SCOPE)))
        assertTrue(boundary.isApplicationTokenAllowedForPath(service, setOf(SERVICE_SCOPE)))
        assertFalse(boundary.isApplicationTokenAllowedForPath(service, setOf(INTEGRATION_SCOPE)))
    }

    private fun servedRoutes(): Set<String> =
        operationsInterfaces().flatMap { operations ->
            operations.declaredMethods.flatMap { method ->
                val route = routeOf(operations, method).replace(PATH_PARAMETER, "{}")
                VERBS.filter { method.isAnnotationPresent(it) }.map { verb -> "${verb.simpleName} $route" }
            }
        }.toSet()

    private fun operationsInterfaces(): List<Class<*>> =
        Files.walk(SOURCE_ROOT.resolve(RESOURCE_PACKAGE)).use { files ->
            files
                .filter { it.parent.fileName.toString() == "operations" }
                .filter { it.fileName.toString().endsWith("ResourceOperations.kt") }
                .map { Class.forName(SOURCE_ROOT.relativize(it).joinToString(".").removeSuffix(".kt")) }
                .toList()
        }

    private fun routeOf(operations: Class<*>, methodName: String): String =
        routeOf(operations, operations.declaredMethods.single { it.name == methodName })

    private fun routeOf(operations: Class<*>, method: Method): String =
        listOf(operations.getAnnotation(Path::class.java), method.getAnnotation(Path::class.java))
            .flatMap { it?.value.orEmpty().split('/') }
            .filter { it.isNotBlank() }
            .joinToString(separator = "/", prefix = "/")

    private fun shippedApplicationPrefixes(): Set<String> {
        val shipped = Properties()
        Files.newBufferedReader(Paths.get("src", "main", "resources", "application.properties")).use { reader ->
            shipped.load(reader)
        }
        return shipped.getProperty("app.auth.application.allowed-endpoint-prefixes")
            .substringAfter(':')
            .removeSuffix("}")
            .split(',')
            .map { it.trim() }
            .toSet()
    }

    private companion object {
        val SOURCE_ROOT = Paths.get("src", "main", "kotlin")
        val RESOURCE_PACKAGE = Paths.get("com", "docuhyphen", "app", "api", "resource")
        val PATH_PARAMETER = Regex("""\{[^}]+}""")
        val VERBS = listOf(
            GET::class.java,
            POST::class.java,
            PUT::class.java,
            PATCH::class.java,
            DELETE::class.java,
            HEAD::class.java,
        )
        const val INTEGRATION_SCOPE = "scope:integration"
        const val SERVICE_SCOPE = "scope:service"
        const val GENERAL_SCOPE = "scope:general"
        val AGREED_ROUTES = listOf(
            "GET /app-users/current",
            "GET /app-users/current/session",
            "PUT /app-users/current/settings",
            "PUT /app-users/current/person",
            "POST /app-users/current/avatar",
            "GET /app-users/current/avatar",
            "DELETE /app-users/current/avatar",
            "GET /app-users/{}/avatar",
            "PUT /app-users/{}/settings",
            "GET /app-users/{}/persons/{}/organization",
            "POST /app-users/current/email/update-initiation",
            "POST /app-users/current/email/update-old-email-confirmation",
            "POST /app-users/current/email/update-completion",
            "POST /entity-registrations/persons",
            "POST /entity-registrations/organizations",
            "POST /auth/admin-approvals",
            "POST /auth/sign-in/initiation",
            "POST /auth/sign-in/method-lookup",
            "POST /auth/step-up/initiation",
            "POST /auth/step-up/completion",
            "POST /auth/identity-providers/link/initiation",
            "POST /auth/identity-providers/internal/password-setup",
            "POST /auth/oauth/link-confirmations",
            "POST /auth/sign-up/email-confirmations",
            "GET /auth/sign-up/email-confirmations/{}",
            "POST /auth/token/refreshes",
            "POST /contact-details/{}/email/update-initiation",
            "POST /contact-details/{}/email/update-completion",
            "POST /contact-details/{}/phone/update-initiation",
            "POST /contact-details/{}/phone/update-completion",
            "POST /no-auth/exchanges/{}/access-code-verifications",
            "POST /sequences/{}/reset",
            "GET /workflows/entity-lookup-results",
            "POST /workflows/steps/{}/decisions",
            "GET /exchanges/search-results",
            "POST /organizations/{}/identity-providers/secrets/rotation/runs",
            "POST /auth/applications/tokens",
            "GET /auth/applications/integration/pings",
            "GET /auth/applications/service/pings",
        )
    }
}
