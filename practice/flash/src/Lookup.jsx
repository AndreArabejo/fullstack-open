const Lookup = () => {
    const designs = [
        {id: '1', name:'swallow', style:'traditional', price: 120, available: true},
        {id: '2', name:'dagger', style:'neo', price: 150, available: false},
        {id: '3', name:'anchor', style:'geometric', price: 170, available: false}
    ]

    const findDesign = designs.find(d => d.name === 'anchor')

    return (
        <>
            <p>{findDesign.name} {findDesign.price}</p>
        </>
    )
}

export default Lookup