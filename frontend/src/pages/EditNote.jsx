
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import NoteForm from "../components/NoteForm";
import api from "../services/api";

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing note
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await api.get(`/notes/${id}`);

        setTitle(response.data.data.title);
        setContent(response.data.data.content);

      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to fetch note."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  // Update note
  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) {
      setError("Title and content cannot be empty.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      await api.put(`/notes/${id}`, {
        title: cleanTitle,
        content: cleanContent,
      });

      navigate("/notes");

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update note."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p>Loading note...</p>;
  }

  return (
    <div className="edit-note-page">
      <h1>Edit Note</h1>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <NoteForm
        title={title}
        content={content}
        editingId={id}
        submitting={submitting}
        onTitleChange={setTitle}
        onContentChange={setContent}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/notes")}
      />
    </div>
  );
}

export default EditNote;
