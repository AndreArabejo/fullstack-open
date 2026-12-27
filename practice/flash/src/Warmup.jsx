// NEXT: {fn} in JSX hands over the function, not its result. Show Yes/No from tradArtist.available.

const ArtistSearch = () => {
    const tattooArtists = [
        {id:'1', name: 'Josh', available: true, style: 'geometric'},
        {id:'2', name: 'Maria', available: false, style: 'minimalist'},
        {id:'3', name: 'Andre', available: true, style: 'traditional'},
        {id:'4', name: 'Alex', available: false, style: 'neo'},
    ]

    const availableArtists = tattooArtists.filter(
        a => a.available === true
    )

    const tradArtist = tattooArtists.find(
        a => a.style === 'traditional'
    )

    return (
        <div>
            <h1>Our Artists</h1>
            <h2>Available</h2>
            {availableArtists.map(a => <li key={a.id}>{a.name}</li>)}
            <h2>Feature of the Week: Our trad artist</h2>
            <h3>{tradArtist.name}</h3>
            <p>Is {tradArtist.name} available? {tattooArtists.some(t => t.style === 'traditional' && t.available) ? 'Yes' : 'No'}
            </p>
        </div>
    )
}

export default ArtistSearch
