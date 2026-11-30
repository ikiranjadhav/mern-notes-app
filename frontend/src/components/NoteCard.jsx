
function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="note-card">

      <h3>{note.title}</h3>

      <p>{note.content}</p>

      <div className="note-actions">

        <button
          type="button"
          className="edit-btn"
          onClick={() => onEdit(note)}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(note._id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default NoteCard;
