const Note = ({ note, cambiarImportancia }) => {
    const label = note.important
        ? 'Hacer NO importante' : 'Hacer importante'
    return (
        <li className="note">
            {note.content}
            <button onClick={cambiarImportancia}>{label}</button>
        </li>
    )
}

export default Note