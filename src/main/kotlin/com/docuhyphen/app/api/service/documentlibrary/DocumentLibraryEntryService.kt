package com.docuhyphen.app.api.service.documentlibrary

import com.docuhyphen.app.api.model.entity.DocumentLibraryEntry
import com.docuhyphen.app.api.repository.documentlibrary.DocumentLibraryRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject
import java.util.*

@ApplicationScoped
class DocumentLibraryEntryService @Inject constructor(
    private val documentLibraryRepository: DocumentLibraryRepository,
) {
    fun findById(entryId: UUID): DocumentLibraryEntry? = documentLibraryRepository.findById(entryId)

    fun create(entry: DocumentLibraryEntry): DocumentLibraryEntry = documentLibraryRepository.save(entry)
}
