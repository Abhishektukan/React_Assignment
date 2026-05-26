import React, { useState, useEffect } from "react";
import { GENRES } from "./SearchAndFilter";

const FORM_GENRES = GENRES.filter((g) => g !== "All Genres");

const EMPTY_FORM = {
  title: "",
  author: "",
  genre: "",
  year: new Date().getFullYear(),
  description: "",
};

export default function BookForm({ book, onSubmit, onClose, loading }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || "",
        author: book.author || "",
        genre: book.genre || "",
        year: book.year || new Date().getFullYear(),
        description: book.description || "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [book]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.author.trim()) errs.author = "Author is required";
    if (!form.genre) errs.genre = "Genre is required";
    if (!form.year || form.year < 1000 || form.year > new Date().getFullYear() + 1) {
      errs.year = `Year must be between 1000 and ${new Date().getFullYear() + 1}`;
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    const payload = {
      ...form,
      year: parseInt(form.year, 10),
      ...(book ? { coverColor: book.coverColor } : {}),
    };
    await onSubmit(payload);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-panel">
        <div className="modal-header">
          <h2 className="modal-title">{book ? "Edit Book" : "Add New Book"}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form className="book-form" onSubmit={handleSubmit} noValidate>
          <div className={`form-group ${errors.title ? "has-error" : ""}`}>
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. The Great Gatsby"
              autoFocus
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          <div className={`form-group ${errors.author ? "has-error" : ""}`}>
            <label htmlFor="author">Author *</label>
            <input
              id="author"
              name="author"
              type="text"
              value={form.author}
              onChange={handleChange}
              placeholder="e.g. F. Scott Fitzgerald"
            />
            {errors.author && <span className="field-error">{errors.author}</span>}
          </div>

          <div className="form-row">
            <div className={`form-group ${errors.genre ? "has-error" : ""}`}>
              <label htmlFor="genre">Genre *</label>
              <select
                id="genre"
                name="genre"
                value={form.genre}
                onChange={handleChange}
              >
                <option value="">Select genre…</option>
                {FORM_GENRES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              {errors.genre && <span className="field-error">{errors.genre}</span>}
            </div>

            <div className={`form-group ${errors.year ? "has-error" : ""}`}>
              <label htmlFor="year">Publication Year *</label>
              <input
                id="year"
                name="year"
                type="number"
                value={form.year}
                onChange={handleChange}
                min="1000"
                max={new Date().getFullYear() + 1}
                placeholder="e.g. 1999"
              />
              {errors.year && <span className="field-error">{errors.year}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description <span className="optional">(optional)</span></label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Brief summary of the book…"
              rows={3}
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? (
                <><span className="mini-spinner white" /> Saving…</>
              ) : book ? (
                "Save Changes"
              ) : (
                "Add Book"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
