import { useState, useEffect } from 'react'
import axios from 'axios'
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
    axios
      .get('http://localhost:3001/persons')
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

    //if name is empty
    if (trimmedName === '') {
      return alert('Name cannot be empty')
    }
    //if number is empty
    if (trimmedNumber === '') {
      return alert('Number cannot be empty')
    }
    //If name exists, return
    if (persons.some(p => p.name.toLowerCase() === trimmedName.toLowerCase())) {
      return alert(`${trimmedName} is already added to phonebook`)
    }

    const personObject = {
      name: trimmedName,
      number: trimmedNumber
    }
    axios
      .post('http://localhost:3001/persons', personObject)
      .then(response => {
        setPersons(persons.concat(response.data))
        setNewNumber('')
        setNewName('')
      })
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
      <Persons shown={shown}/>
    </div>
  )
}

export default App