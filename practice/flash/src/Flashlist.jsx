const Flashlist = ({designs, handeDelete}) => {
    return (
        <>
            {designs.map(d => (
                <div>
                    <h2>{d.name}</h2>
                    <button>Claim</button>
                </div>
            )
            )}
        </>
    )
}

export default Flashlist