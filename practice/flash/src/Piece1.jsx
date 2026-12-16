const Piece1 = ({ name, handleClick, claim }) => {
    return (
        <>
            <button onClick={handleClick}>Click</button>
            <button onClick={() => claim(name)}>Click</button>
        </>
    )
}

export default Piece1