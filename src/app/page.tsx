"use client";

import { useState } from "react";

type Note = {
  id: number;
  title: string;
  content: string;
};

export default function NotesApp() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);

  const handleAddNote = () => {
    if (!title.trim() || !content.trim()) return;

    const newNote: Note = {
      id: Date.now(),
      title,
      content,
    };

    setNotes([newNote, ...notes]);
    setTitle("");
    setContent("");
  };

  const deleteNote = (id: number) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <section
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "#0d6efd",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          📝 Notes App
        </h1>

        {/* Input Fields */}
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px",
              border: "2px solid #dee2e6",
              borderRadius: "8px",
            }}
          />
          <textarea
            placeholder="Write your note here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              minHeight: "100px",
              border: "2px solid #dee2e6",
              borderRadius: "8px",
              resize: "none",
            }}
          />
          <button
            onClick={handleAddNote}
            style={{
              marginTop: "10px",
              padding: "12px 20px",
              background: "#0d6efd",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Add Note
          </button>
        </div>

        {/* Notes List */}
        <div style={{ display: "grid", gap: "15px" }}>
          {notes.map((note) => (
            <div
              key={note.id}
              style={{
                padding: "20px",
                background: "#e9f5ff",
                border: "2px solid #0d6efd",
                borderRadius: "10px",
              }}
            >
              <h2
                style={{
                  fontSize: "20px",
                  marginBottom: "8px",
                  color: "#0d6efd",
                }}
              >
                {note.title}
              </h2>
              <p style={{ marginBottom: "12px" }}>{note.content}</p>
              <button
                onClick={() => deleteNote(note.id)}
                style={{
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
