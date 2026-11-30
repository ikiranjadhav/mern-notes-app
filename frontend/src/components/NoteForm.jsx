
function NoteForm({
  title,
  content,
  editingId,
  submitting,
  onTitleChange,
  onContentChange,
  onSubmit,
  onCancel,
}) {
  return (
    <section className="form-section">

      <h2>
        {editingId ? "Edit Note" : "Create New Note"}
      </h2>

      <form onSubmit={onSubmit}>

        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          required
          rows="5"
        />

        <div className="form-buttons">

          <button
            type="submit"
            className="primary-btn"
            disabled={submitting}
          >
            {submitting
              ? "Please wait..."
              : editingId
                ? "Update Note"
                : "Add Note"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}

        </div>

      </form>
    </section>
  );
}

export default NoteForm;
