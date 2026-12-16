import Flashcard from './Flashcard'
import Booking from './Booking'

const App = () => {
  const name = ['swallow', 'dagger', 'anchor']
  const style = ['traditional', 'neo', 'geometric']
  const price = [120, 150, 170]

  const claim = (design) => {
    console.log('claimed ' + design)
  }

  return (
    <div>
      <h1>Flash</h1>
      <Flashcard name={name[0]} style={style[0]} price={price[0]} claim={claim}/>
      <Flashcard name={name[1]} style={style[1]} price={price[1]} claim={claim}/>
      <Flashcard name={name[2]} style={style[2]} price={price[2]} claim={claim}/>
      <div>
        <Booking />
      </div>
    </div>
    
  )
}

export default App