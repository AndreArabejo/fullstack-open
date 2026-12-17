const Available = () => {
    const designs = [
        {id: '1', name:'swallow', style:'traditional', price: 120, available: true},
        {id: '2', name:'dagger', style:'neo', price: 150, available: false},
        {id: '3', name:'anchor', style:'geometric', price: 170, available: false}
    ]

    const availableDesigns = designs.filter(d => d.available === true)
    const designId2 = designs.find(d => d.id === '2')
    const claimStatus = designs.some(d => d.available) ? '' : 'All claimed'

    return (
        <>
            <p>{claimStatus}</p>
            <h2>Available designs:</h2>
            {availableDesigns.map(d => 
                <li key={d.id}>{d.name}</li>
            )}

            <h2>{designId2.name}</h2>
        </>
    )
}

export default Available