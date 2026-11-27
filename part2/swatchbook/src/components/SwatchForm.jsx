const SwatchForm = ({
    addSwatch,
    handleNewName,
    newName,
    handleNewHex,
    newHex,
    errorMessage
}) => {
    return (
        <div>
            <form onSubmit={addSwatch}>
                Name: <input onChange={handleNewName} value={newName}/>
                Hex: <input onChange={handleNewHex} value={newHex}/>
                <button type="submit">add</button>
            </form>
            <div>{errorMessage}</div>
            <div>Preview: {newName} {newHex}</div>
        </div>
    )
}

export default SwatchForm