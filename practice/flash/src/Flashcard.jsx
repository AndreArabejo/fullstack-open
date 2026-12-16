import Piece1 from './Piece1'

const Flashcard = ({ name, style, price, claim }) => {
    return (
        <>
            <h2>{name}</h2>
            <p>{style} · {price}</p>
            <Piece1 name={name} claim={claim}/>
        </>
    )
}

export default Flashcard