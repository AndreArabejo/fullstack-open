const Persons = ({ shown, handleDelete }) => {
    return (
        <ul>
        {shown.map(person => <li key={person.id}>{person.name} | {person.number} <button onClick={() => handleDelete(person.id)}>Delete</button></li>)}
        </ul>
    )
}

export default Persons