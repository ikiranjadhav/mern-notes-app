
import NoteCard from "./NoteCard";

function NoteList({
  notes,
  loading,
  onEdit,
  onDelete,
}) {
  return (
    <section className="notes-section">

      <h2>All Notes ({notes.length})</h2>

      {loading ? (
        <p className="loading-message">
          Loading notes...
        </p>
      ) : notes.length === 0 ? (
        <p className="empty-message">
          No notes found!
        </p>
      ) : (

        <div className="notes-grid">

          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}

        </div>

      )}

    </section>
  );
}

export default NoteList;
