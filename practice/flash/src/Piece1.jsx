const Piece1 = ({ handleClick, claim }) => {
    return (
        <>
            <button onClick={handleClick}>Click</button>
            <button onClick={() => claim('name')}>Click</button>
        </>
    )
}

export default Piece1