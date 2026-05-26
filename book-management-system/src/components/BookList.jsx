import React from "react";
import BookCard from "./BookCard";

export default function BookList({ books, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="book-grid skeleton-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="book-card skeleton-card">
            <div className="skeleton-spine" />
            <div className="skeleton-body">
              <div className="skeleton-line short" />
              <div className="skeleton-line title" />
              <div className="skeleton-line medium" />
              <div className="skeleton-line long" />
              <div className="skeleton-line long" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-illustration">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect x="10" y="15" width="22" height="50" rx="3" fill="var(--gold)" opacity="0.3" />
            <rect x="34" y="20" width="18" height="45" rx="3" fill="var(--gold)" opacity="0.2" />
            <rect x="54" y="10" width="16" height="55" rx="3" fill="var(--gold)" opacity="0.15" />
            <circle cx="40" cy="38" r="14" stroke="var(--gold)" strokeWidth="2" strokeDasharray="4 3" />
            <text x="40" y="44" textAnchor="middle" fontSize="16" fill="var(--gold)">?</text>
          </svg>
        </div>
        <h3 className="empty-title">No books found</h3>
        <p className="empty-sub">Try adjusting your search or filters, or add a new book.</p>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
