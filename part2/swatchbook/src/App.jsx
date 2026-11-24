import { useState } from 'react'

const App = () => {
  const [swatches, setSwatches] = useState([
    { id: '1', name: 'Ink', hex: '#1b1f3b' },
    { id: '2', name: 'Bone', hex: '#e9e4d8' },
    { id: '3', name: 'Rust', hex: '#b5542d' }
  ])

  const [newName, setNewName] = useState('')
  const [newHex, setNewHex] = useState('')

  const handleNewName = (event) => {
    setNewName(event.target.value)
  }
  const handleNewHex = (event) => {
    setNewHex(event.target.value)
  }

  return (
    <div>
      <h2>Swatchbook</h2>
      <form>
        Name: <input onChange={handleNewName} value={newName}/>
        Hex: <input onChange={handleNewHex} value={newHex}/>
      </form>
      <div>Preview: {newName} {newHex}</div>
      <ul>
        {swatches.map(swatch => 
          <li key={swatch.id}>{swatch.name} {swatch.hex}</li>
        )}
      </ul>
    </div>
  )

}

export default App