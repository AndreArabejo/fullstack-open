import Sheet from './Sheet'
import Booking from './Booking'
import Available from './Available'


const App = () => {
  const claim = (design) => {
    console.log('claimed ' + design)
  }

  return (
    <div>
      <h1>Flash</h1>
      <Available />
      <Sheet />
      <div>
        <Booking />
      </div>
    </div>
    
  )
}

export default App