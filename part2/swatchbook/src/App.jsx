import { useState } from 'react'

const App = () => {
  const [swatches, setSwatches] = useState([
    { id: '1', name: 'Ink', hex: '#1b1f3b' },
    { id: '2', name: 'Bone', hex: '#e9e4d8' },
    { id: '3', name: 'Rust', hex: '#b5542d' }
  ])

  return (
    <div>
      <h2>Swatchbook</h2>
      <ul>
        {swatches.map(swatch => 
          <li key={swatch.id}>{swatch.name} {swatch.hex}</li>
        )}
      </ul>
    </div>
  )

}

export default App