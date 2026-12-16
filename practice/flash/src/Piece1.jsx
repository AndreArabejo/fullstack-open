const Piece1 = ({ name, claim }) => {
    return (
        <>
            <button onClick={() => claim(name)}>Click</button>
        </>
    )
}

export default Piece1