import { useState } from 'react'
import SwatchForm from './components/SwatchForm'
import Search from './components/Search'
import SwatchList from './components/SwatchList'

const App = () => {
  const [swatches, setSwatches] = useState([
    { id: '1', name: 'Ink', hex: '#1b1f3b' },
    { id: '2', name: 'Bone', hex: '#e9e4d8' },
    { id: '3', name: 'Rust', hex: '#b5542d' }
  ])

  console.log(swatches)

  const [search, setSearch] = useState('')
  const [newName, setNewName] = useState('')
  const [newHex, setNewHex] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const shown = search.trim() === ''
    ? swatches
    : swatches.filter(swatch => 
      swatch.name.toLowerCase().includes(search.trim().toLowerCase())
    )

  const handleSearch = (event) => {
    setSearch(event.target.value)
  }

  const handleNewName = (event) => {
    setNewName(event.target.value)
  }
  const handleNewHex = (event) => {
    setNewHex(event.target.value)
  }

  const addSwatch = (event) => {
    event.preventDefault()
    const name = newName.trim()
    const hex = newHex.trim()
    const existing = swatches.find(
      swatch => swatch.hex.toLowerCase() === hex.toLowerCase()
    )
    const formatCheck = /^#[0-9a-f]{6}$/i.test(hex)

    if (!name) {
      setErrorMessage('The name cannot be empty')
      return
    }

    if (!hex) {
      setErrorMessage('The hex cannot be empty')
      return
    }

    if (existing) {
      setErrorMessage(`${hex} is already saved as ${existing.name}`)
      return
    }

    if (!formatCheck) {
      setErrorMessage('Hex must look like #b5542d')
      return
    }

    const swatchObject = {
      id: String(swatches.length + 1), 
      name, 
      hex
    }
    setSwatches(swatches.concat(swatchObject))
    setNewName('')
    setNewHex('')
    setErrorMessage('')
    
  }

  return (
    <div>
      <h2>Swatchbook</h2>
      <SwatchForm 
        addSwatch={addSwatch}
        handleNewName={handleNewName}
        nameValue={newName}
        handleNewHex={handleNewHex}
        hexValue={newHex}
        errorMessage={errorMessage}
      />
      <Search 
        handleSearch={handleSearch} 
        searchKey={search} 
        shown={shown} 
        swatches={swatches}
      />
      <SwatchList shown={shown}/>
    </div>
  )

}

export default App