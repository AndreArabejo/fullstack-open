import Sheet from './Sheet'
import Booking from './Booking'
import Available from './Available'
import Lookup from './Lookup'
import Warmup from './Warmup'


const App = () => {
  const claim = (design) => {
    console.log('claimed ' + design)
  }

  return (
    <div>
      <Lookup />
      <h1>Flash</h1>
      <Available />
      <Sheet />
      <div>
        <Booking />
      </div>
      <div>
        <Warmup />
      </div>
    </div>
    
  )
}

export default App