const Booking = () => {

    const reset = () => {
        console.log('reset')
    }

    const book = (design) => {
        console.log('booked ' + design)
    }

    return (
        <>
            <button onClick={reset}>reset</button>
            <button onClick={() => book('dagger')}>book</button>
        </> 
    )

}

export default Booking