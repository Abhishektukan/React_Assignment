import { useState, useEffect, useCallback } from "react";
import { bookService } from "../services/bookService";

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await bookService.getAll();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const addBook = async (bookData) => {
    setActionLoading(true);
    setError(null);
    try {
      const newBook = await bookService.create(bookData);
      setBooks((prev) => [...prev, newBook]);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const editBook = async (id, bookData) => {
    setActionLoading(true);
    setError(null);
    try {
      const updated = await bookService.update(id, bookData);
      setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const deleteBook = async (id) => {
    setActionLoading(true);
    setError(null);
    try {
      await bookService.remove(id);
      setBooks((prev) => prev.filter((b) => b.id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  return {
    books,
    loading,
    error,
    actionLoading,
    addBook,
    editBook,
    deleteBook,
    refetch: fetchBooks,
  };
}
