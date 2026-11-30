
import { useEffect, useState } from "react";
import api from "../services/api";
import "../App.css";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import { useTheme } from "../context/ThemeContext";


function Notes() {
  // Store all notes
  const [notes, setNotes] = useState([]);

  // Access Theme Context
const { theme, toggleTheme } = useTheme();

  // Store form input values
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Store search input
  const [searchTerm, setSearchTerm] = useState("");

  // Store the ID of the note being edited
  const [editingId, setEditingId] = useState(null);

      // Loading state
    const [loading, setLoading] = useState(true);

    // Form submission state
    const [submitting, setSubmitting] = useState(false);

    // Store error and success messages
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

  // Fetch all notes
// FETCH ALL NOTES
const fetchNotes = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await api.get("/notes");

    setNotes(response.data.data);

  } catch (error) {
    console.log("Fetch error:", error);

    setError(
      error.response?.data?.message ||
      "Unable to fetch notes. Please try again."
    );

  } finally {
    setLoading(false);
  }
};

  // Run when component loads
  useEffect(() => {
    fetchNotes();
  }, []);

// CREATE AND UPDATE NOTE
const handleSubmit = async (e) => {
  e.preventDefault();
  // Remove unnecessary spaces
const cleanTitle = title.trim();
const cleanContent = content.trim();

// Validate form
if (!cleanTitle || !cleanContent) {
  setError("Title and content cannot be empty.");
  return;
}

// Clear previous messages
setError("");
setMessage("");

setSubmitting(true);

  
    
try {
  if (editingId) {

    // UPDATE EXISTING NOTE
    const response = await api.put(`/notes/${editingId}`, {
      title: cleanTitle,
      content: cleanContent,
    });

    // Update note in frontend state
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note._id === editingId
          ? response.data.data
          : note
      )
    );

    // Show success message
    setMessage("Note updated successfully!");

  } else {

    // CREATE NEW NOTE
    const response = await api.post("/notes", {
      title: cleanTitle,
      content: cleanContent,
    });

    // Add new note to frontend state
    setNotes((prevNotes) => [
      response.data.data,
      ...prevNotes,
    ]);

    // Show success message
    setMessage("Note created successfully!");
  }

  // Clear form after success
  setTitle("");
  setContent("");
  setEditingId(null);

} catch (error) {

  setError(
    error.response?.data?.message ||
    "Something went wrong. Please try again."
  );

} finally {

  setSubmitting(false);

}
  
};

// EDIT NOTE
const handleEdit = (note) => {
  // Put existing note data into form
  setTitle(note.title);
  setContent(note.content);

  // Store note ID
  setEditingId(note._id);
};

// DELETE NOTE
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this note?"
  );

  if (!confirmDelete) return;

  setError("");
  setMessage("");

  try {
    await api.delete(`/notes/${id}`);

    setNotes((prevNotes) =>
      prevNotes.filter((note) => note._id !== id)
    );

    setMessage("Note deleted successfully!");

  } catch (error) {
    setError(
      error.response?.data?.message ||
      "Unable to delete note."
    );
  }
};

// Filter notes based on search input
const filteredNotes = notes.filter((note) => {
  return (
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );
});

return (
  <div className={`app-container ${theme}`}>

    {/* HEADER */}
    <header className="header">
  <h1>My Notes</h1>

  <p>Organize your thoughts and ideas</p>

  <button
    type="button"
    className="theme-btn"
    onClick={toggleTheme}
  >
    {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
  </button>
</header>

    {/* MAIN CONTENT */}
    <main className="main-content">

     <NoteForm
  title={title}
  content={content}
  editingId={editingId}
  submitting={submitting}
  onTitleChange={setTitle}
  onContentChange={setContent}
  onSubmit={handleSubmit}
  onCancel={() => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setError("");
  }}
/>

{/* SEARCH INPUT */}
<input
  type="text"
  className="search-input"
  placeholder="Search notes by title or content..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

{/* SUCCESS MESSAGE */}
{message && (
  <p className="success-message">{message}</p>
)}

{/* ERROR MESSAGE */}
{error && (
  <p className="error-message">{error}</p>
)}

{/* NOTES LIST */}
<NoteList
  notes={filteredNotes}
  loading={loading}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>

    </main>

  </div>
);

}

export default Notes;
