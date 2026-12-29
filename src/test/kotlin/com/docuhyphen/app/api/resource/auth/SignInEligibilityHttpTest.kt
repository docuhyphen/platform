package com.docuhyphen.app.api.resource.auth

import com.docuhyphen.app.api.migration.execute
import com.docuhyphen.app.api.service.exchange.DocumentVersionStoragePostgreSQLResource
import io.quarkus.test.common.QuarkusTestResource
import io.quarkus.test.junit.QuarkusTest
import io.restassured.RestAssured.given
import io.restassured.http.ContentType
import io.restassured.response.Response
import jakarta.inject.Inject
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.mindrot.jbcrypt.BCrypt
import java.sql.Timestamp
import java.time.Instant
import java.util.*
import javax.sql.DataSource

@QuarkusTest
@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)
class SignInEligibilityHttpTest
{
    @Inject
    lateinit var dataSource: DataSource

    @Test
    fun `password sign in tells a proven caller why the account is refused`()
    {
        val placeholder = account(temporary = true, active = false, deprovisioned = false)
        assertError(initiate(placeholder), SIGN_UP_MESSAGE, "SIGN_UP_REQUIRED")

        listOf(
            account(temporary = true, active = false, deprovisioned = true),
            account(temporary = false, active = false, deprovisioned = false),
            account(temporary = false, active = true, deprovisioned = true),
        ).forEach { email -> assertError(initiate(email), INACTIVE_MESSAGE, null) }
    }

    private fun initiate(email: String): Response =
        given()
            .contentType(ContentType.JSON)
            .body("""{"email":"$email","password":"$PASSWORD"}""")
            .post("/auth/sign-in/initiation")

    private fun assertError(response: Response, message: String, reasonCode: String?)
    {
        assertEquals(403, response.statusCode, response.body.asString())
        assertEquals(
            mapOf("errorMessage" to message, "reasonCode" to reasonCode, "retryAfterSeconds" to null),
            response.jsonPath().getMap<String, Any?>("$"),
        )
    }

    private fun account(temporary: Boolean, active: Boolean, deprovisioned: Boolean): String
    {
        val userId = UUID.randomUUID()
        val email = "eligibility-${userId.toString().take(12)}@process.test"
        val now = Timestamp.from(Instant.now())
        dataSource.connection.use { connection ->
            execute(
                connection,
                """
                INSERT INTO app_user
                    (id, is_active, created_date, email, email_verification_completed, is_temporary,
                     sign_in_attempts, exchange_version, multifactor_authentication_type,
                     is_password_temporary, email_mfa_fallback_enabled, password, password_salt, deprovisioned_at)
                VALUES (?, ?, ?, ?, TRUE, ?, 0, 0, 'EMAIL', FALSE, FALSE, ?, ?, ?)
                """.trimIndent(),
                userId, active, now, email, temporary, BCrypt.hashpw(PASSWORD, BCrypt.gensalt()),
                "synthetic-salt", now.takeIf { deprovisioned },
            )
        }
        return email
    }

    private companion object
    {
        const val PASSWORD = "Synthetic-Passw0rd!"
        const val SIGN_UP_MESSAGE =
            "This email has not finished account setup yet. Sign up first to create your password and access the Exchange."
        const val INACTIVE_MESSAGE =
            "This account is not currently active. If you were invited to an Exchange, please sign up first. " +
                    "If you believe this is an error, please contact the person who sent you the invitation."
    }
}
