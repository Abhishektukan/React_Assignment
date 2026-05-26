import React from "react";

const GENRES = [
  "All Genres",
  "Classic Fiction",
  "Science Fiction",
  "Fantasy",
  "Dystopian",
  "Non-Fiction",
  "Mystery",
  "Romance",
  "Thriller",
  "Biography",
  "History",
  "Self-Help",
  "Horror",
  "Adventure",
];

export default function SearchAndFilter({
  searchQuery,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  totalBooks,
  filteredCount,
}) {
  return (
    <div className="search-filter-bar">
      <div className="search-wrap">
        <span className="search-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="10.5" y1="10.5" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
        <input
          type="text"
          className="search-input"
          placeholder="Search by title or author..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button className="search-clear" onClick={() => onSearchChange("")}>
            ×
          </button>
        )}
      </div>

      <div className="filter-wrap">
        <span className="filter-label">Genre:</span>
        <select
          className="genre-select"
          value={selectedGenre}
          onChange={(e) => onGenreChange(e.target.value)}
        >
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="results-count">
        {filteredCount < totalBooks ? (
          <span>
            <strong>{filteredCount}</strong> of {totalBooks} books
          </span>
        ) : (
          <span>
            <strong>{totalBooks}</strong> {totalBooks === 1 ? "book" : "books"}
          </span>
        )}
      </div>
    </div>
  );
}

export { GENRES };
