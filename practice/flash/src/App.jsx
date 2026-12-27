import Sheet from './Sheet'
import Booking from './Booking'
import Available from './Available'
import Lookup from './Lookup'
import Warmup from './Warmup'
import {useState} from 'react'
import Flashlist from './Flashlist'

const App = () => {
  const claim = (design) => {
    console.log('claimed ' + design)
  }

  const [designs, setDesigns] = useState([
        {id: '1', name:'swallow', style:'traditional', price: 120, available: true},
        {id: '2', name:'dagger', style:'neo', price: 150, available: false},
        {id: '3', name:'anchor', style:'geometric', price: 170, available: false}
    ])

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