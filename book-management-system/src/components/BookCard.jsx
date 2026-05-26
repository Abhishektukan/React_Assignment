import React, { useState } from "react";

export default function BookCard({ book, onEdit, onDelete }) {
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDeleteClick = () => {
    if (confirmDelete) {
      setDeleting(true);
      onDelete(book.id).finally(() => {
        setDeleting(false);
        setConfirmDelete(false);
      });
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  const initials = book.title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div className="book-card">
      <div className="book-spine" style={{ background: book.coverColor || "#2c4a6e" }}>
        <span className="spine-initials">{initials}</span>
        <div className="spine-lines">
          <div className="spine-line" />
          <div className="spine-line short" />
        </div>
      </div>

      <div className="book-body">
        <div className="book-meta-top">
          <span className="genre-tag">{book.genre}</span>
          <span className="pub-year">{book.year}</span>
        </div>

        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>

        {book.description && (
          <p className="book-desc">{book.description}</p>
        )}

        <div className="book-actions">
          <button
            className="btn-edit"
            onClick={() => onEdit(book)}
            disabled={deleting}
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1 12L4.5 11L11.5 4L9 1.5L2 8.5L1 12Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
              <path d="M9 1.5L11.5 4" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            Edit
          </button>
          <button
            className={`btn-delete ${confirmDelete ? "confirm" : ""}`}
            onClick={handleDeleteClick}
            disabled={deleting}
          >
            {deleting ? (
              <span className="mini-spinner" />
            ) : confirmDelete ? (
              "Confirm?"
            ) : (
              <>
                <svg width="12" height="13" viewBox="0 0 12 13" fill="none">
                  <path d="M1 3.5H11M4.5 3.5V2.5C4.5 2 5 1.5 6 1.5C7 1.5 7.5 2 7.5 2.5V3.5M2 3.5L2.5 11C2.5 11.5 3 12 3.5 12H8.5C9 12 9.5 11.5 9.5 11L10 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                Delete
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
