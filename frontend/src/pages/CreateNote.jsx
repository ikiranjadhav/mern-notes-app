
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import NoteForm from "../components/NoteForm";
import api from "../services/api";

function CreateNote() {
  // Store form values
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Store submission status
  const [submitting, setSubmitting] = useState(false);

  // Store error message
  const [error, setError] = useState("");

  // Navigation function
  const navigate = useNavigate();

  // CREATE NOTE
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Remove unnecessary spaces
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    // Validate inputs
    if (!cleanTitle || !cleanContent) {
      setError("Title and content cannot be empty.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      // Send data to backend
      await api.post("/notes", {
        title: cleanTitle,
        content: cleanContent,
      });

      // Navigate after successful creation
      navigate("/notes");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to create note. Please try again."
      );

    } finally {
      setSubmitting(false);
    }
  };

  // Cancel button
  const handleCancel = () => {
    navigate("/notes");
  };

  return (
    <div className="create-note-page">

      <h1>Create a New Note</h1>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <NoteForm
        title={title}
        content={content}
        editingId={null}
        submitting={submitting}
        onTitleChange={setTitle}
        onContentChange={setContent}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />

    </div>
  );
}

export default CreateNote;
