import Flashcard from './Flashcard'

const Sheet = () => {
    const designs = [
        {id: '1', name:'swallow', style:'traditional', price: 120},
        {id: '2', name:'dagger', style:'neo', price: 150},
        {id: '3', name:'anchor', style:'geometric', price: 170}
    ]
    return (
        designs.map(d => 
        <Flashcard 
            key={d.id} 
            name={d.name} 
            style={d.style}
            price={d.price}
        />)
    )
}

export default Sheet