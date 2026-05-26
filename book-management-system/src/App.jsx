import React, { useState, useMemo } from "react";
import Header from "./components/Header";
import SearchAndFilter from "./components/SearchAndFilter";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import Toast from "./components/Toast";
import { useBooks } from "./hooks/useBooks";

export default function App() {
  const { books, loading, error, actionLoading, addBook, editBook, deleteBook } = useBooks();

  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All Genres");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q);
      const matchesGenre =
        selectedGenre === "All Genres" || book.genre === selectedGenre;
      return matchesSearch && matchesGenre;
    });
  }, [books, searchQuery, selectedGenre]);

  const handleOpenAdd = () => {
    setEditingBook(null);
    setShowForm(true);
  };

  const handleOpenEdit = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  const handleSubmit = async (formData) => {
    let result;
    if (editingBook) {
      result = await editBook(editingBook.id, formData);
      if (result.success) {
        showToast("Book updated successfully!");
        handleCloseForm();
      } else {
        showToast(result.error || "Failed to update book", "error");
      }
    } else {
      result = await addBook(formData);
      if (result.success) {
        showToast("Book added successfully!");
        handleCloseForm();
      } else {
        showToast(result.error || "Failed to add book", "error");
      }
    }
  };

  const handleDelete = async (id) => {
    const result = await deleteBook(id);
    if (result.success) {
      showToast("Book deleted.");
    } else {
      showToast(result.error || "Failed to delete book", "error");
    }
    return result;
  };

  return (
    <div className="app-root">
      <Header onAddBook={handleOpenAdd} />

      <main className="app-main">
        {error && (
          <div className="error-banner">
            <span>⚠ {error}</span>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}

        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          totalBooks={books.length}
          filteredCount={filteredBooks.length}
        />

        <BookList
          books={filteredBooks}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
          loading={loading}
        />
      </main>

      {showForm && (
        <BookForm
          book={editingBook}
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
          loading={actionLoading}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
