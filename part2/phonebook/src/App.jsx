// NEXT: Sunday, sketch the practice app map in FigJam, 
// then build the first piece. Phonebook done through 2.15.

import { useState, useEffect } from 'react'
import personService from './services/persons'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newSearch, setNewSearch] = useState('')

  useEffect(() => {
    console.log('effect')
    personService
      .getAll()
      .then(response => {
        console.log('promise fulfilled')
        setPersons(response.data)
      })
  }, [])

  const handleSearchChange = (event) => {
    setNewSearch(event.target.value)
  }

  const shown = newSearch.trim() === ''
    ? persons
    : persons.filter(person => 
      person.name.toLowerCase().includes(newSearch.trim().toLowerCase())
    )

  const handlePersonChange = (event) => {
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const addPerson = (event) => {
    event.preventDefault()
    const trimmedName = newName.trim()
    const trimmedNumber = newNumber.trim()
    const existing = persons.find(
      p => p.name.toLowerCase() === trimmedName.toLowerCase()
    )

    //if name is empty
    if (trimmedName === '') {
      return alert('Name cannot be empty')
    }
    //if number is empty
    if (trimmedNumber === '') {
      return alert('Number cannot be empty')
    }
    //If name exists, return
    if (existing) {
      if (window.confirm(`${trimmedName} is already added to phonebook, replace old number with a new one?`)) {
        const changedPerson = {...existing, number: trimmedNumber}
      
      personService
        .update(existing.id, changedPerson)
        .then(response => {
          setPersons(persons.map(p => p.id === existing.id ? response.data : p))
          setNewName('')
          setNewNumber('')
        })
      }
      return
    }

    const personObject = {
      name: trimmedName,
      number: trimmedNumber
    }
    personService
      .create(personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNewNumber('')
        setNewName('')
      })
  }

  const handleDelete = (id) => {
    const person = persons.find(p => p.id === id)
    
    if (window.confirm(`Delete ${person.name}?`)) {
      personService
        .remove(id)
        .then(() => {
          setPersons(persons.filter(p => p.id !== id))
        })
    }
  }

  console.log('render', persons.length)

  return (
    <div>
      <h2>Phonebook</h2>
        <Filter value={newSearch} onChange={handleSearchChange} />
        <PersonForm 
          onSubmit={addPerson}
          newName={newName}
          handleNameChange={handlePersonChange}
          newNumber={newNumber}
          handleNumberChange={handleNumberChange}
        />
      <h2>Numbers</h2>
      <Persons shown={shown} handleDelete={handleDelete}/>
    </div>
  )
}

export default App