import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";
const BOOKS_URL = `${API_BASE}/books`;

const handleError = (error, action) => {
  const message =
    error.response?.data?.message ||
    error.message ||
    `Failed to ${action}`;
  throw new Error(message);
};

const COVER_COLORS = [
  "#2d6a4f", "#6b3a2a", "#b5451b", "#1a1a2e",
  "#4a1942", "#2c4a6e", "#3d405b", "#81606a",
  "#2b4162", "#5f4842", "#1b4332", "#6d3b47",
];

function generateCoverColor() {
  return COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)];
}

export const bookService = {
  async getAll() {
    try {
      const res = await axios.get(BOOKS_URL);
      return res.data;
    } catch (err) {
      handleError(err, "fetch books");
    }
  },

  async create(book) {
    try {
      const res = await axios.post(BOOKS_URL, {
        ...book,
        coverColor: generateCoverColor(),
      });
      return res.data;
    } catch (err) {
      handleError(err, "create book");
    }
  },

  async update(id, book) {
    try {
      const res = await axios.put(`${BOOKS_URL}/${id}`, book);
      return res.data;
    } catch (err) {
      handleError(err, "update book");
    }
  },

  async remove(id) {
    try {
      await axios.delete(`${BOOKS_URL}/${id}`);
    } catch (err) {
      handleError(err, "delete book");
    }
  },
};
