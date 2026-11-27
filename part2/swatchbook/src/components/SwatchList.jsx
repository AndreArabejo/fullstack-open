const SwatchList = ({shown}) => {
    return (
        <div>
            <ul>
                {shown.map(swatch => 
                <li key={swatch.id}>{swatch.name} {swatch.hex}</li>
                )}
            </ul>
        </div>
    )
}

export default SwatchList