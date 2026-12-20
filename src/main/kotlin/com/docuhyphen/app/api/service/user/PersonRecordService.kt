package com.docuhyphen.app.api.service.user

import com.docuhyphen.app.api.model.entity.Person
import com.docuhyphen.app.api.repository.user.PersonRepository
import jakarta.enterprise.context.ApplicationScoped
import jakarta.inject.Inject

@ApplicationScoped
class PersonRecordService @Inject constructor(
    private val personRepository: PersonRepository,
) {
    fun existsByIdentificationNumber(identificationNumber: String): Boolean =
        personRepository.existsByIdentificationNumber(identificationNumber)

    fun create(person: Person): Person = personRepository.save(person)
}
