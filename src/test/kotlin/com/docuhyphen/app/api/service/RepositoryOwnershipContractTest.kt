package com.docuhyphen.app.api.service

import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.Paths

class RepositoryOwnershipContractTest {
    @Test
    fun `services reach repositories of their own domain only`() {
        val serviceRoot = API_ROOT.resolve("service")
        val foreign = kotlinFiles(serviceRoot).flatMap { file ->
            val domain = serviceRoot.relativize(file).getName(0).toString()
            repositoryReferences(file)
                .filter { reference -> reference.groupValues[1] != domain }
                .map { reference -> "${serviceRoot.relativize(file)} uses ${reference.value}" }
        }

        assertTrue(foreign.isEmpty(), "Services using another domain's repository: $foreign")
    }

    @Test
    fun `adapters outside the service layer reach persistence through services`() {
        val direct = ADAPTER_LAYERS.flatMap { layer ->
            kotlinFiles(API_ROOT.resolve(layer)).flatMap { file ->
                repositoryReferences(file).map { reference -> "${API_ROOT.relativize(file)} uses ${reference.value}" }
            }
        }

        assertTrue(direct.isEmpty(), "Adapters using a repository directly: $direct")
    }

    private fun kotlinFiles(root: Path): List<Path> =
        Files.walk(root).use { paths -> paths.filter { it.toString().endsWith(".kt") }.toList() }

    private fun repositoryReferences(file: Path): List<MatchResult> =
        Files.readAllLines(file).flatMap { line -> REPOSITORY_REFERENCE.findAll(line).toList() }

    private companion object {
        val API_ROOT: Path = Paths.get("src", "main", "kotlin", "com", "docuhyphen", "app", "api")
        val REPOSITORY_REFERENCE = Regex("""com\.docuhyphen\.app\.api\.repository\.(\w+)\.[\w*]+""")
        val ADAPTER_LAYERS = listOf("resource", "interceptor", "messaging", "realtime")
    }
}
