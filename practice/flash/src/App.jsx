import Piece1 from './Piece1'

const App = () => {
  const name = 'swallow'

  const handleClick = () => {
    console.log('clicked')
  }

  const claim = (design) => {
    console.log('claimed ' + design)
  }

  return (
    <div>
      <h1>Flash</h1>
      <Piece1 name={name} handleClick={handleClick} claim={claim}/>
    </div>
    
  )
}

export default App