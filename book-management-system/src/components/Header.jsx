import React from "react";

export default function Header({ onAddBook }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo-mark">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect x="4" y="4" width="10" height="24" rx="2" fill="var(--gold)" />
            <rect x="16" y="6" width="12" height="22" rx="2" fill="var(--gold-light)" opacity="0.7" />
            <rect x="6" y="12" width="6" height="1.5" rx="0.75" fill="var(--bg-primary)" />
            <rect x="6" y="15" width="4" height="1.5" rx="0.75" fill="var(--bg-primary)" />
          </svg>
        </div>
        <div className="header-text">
          <h1 className="site-title">Folio</h1>
          <span className="site-subtitle">Book Management System</span>
        </div>
      </div>
      <button className="btn-add-book" onClick={onAddBook}>
        <span className="btn-icon">+</span>
        <span>Add Book</span>
      </button>
    </header>
  );
}
