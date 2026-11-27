const Search = ({handleSearch, search, shown, swatches}) => {
    return (
        <div>
            Search: <input onChange={handleSearch} value={search}></input>
            <p>Showing {shown.length} of {swatches.length}</p>
        </div>
    )
}

export default Search