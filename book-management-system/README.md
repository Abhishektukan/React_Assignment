# Folio — Book Management System

A clean, full-featured Book Management System built with React + Vite, using JSON Server as a mock REST API. Supports full CRUD operations, search, and genre filtering.

## Features

- View all books in a responsive card grid with cover spine accents
- Add new books via a validated modal form
- Edit existing book details inline
- Delete books with a two-step confirmation
- Search books by title or author (live filtering)
- Filter by genre using a dropdown
- Loading skeletons while data fetches
- Toast notifications for all actions
- Error handling for API failures
- Responsive design for mobile and desktop

## Tech Stack

- Frontend: React 18, Vite 5
- Styling: Plain CSS with CSS variables
- HTTP Client: Axios
- Mock API: JSON Server
- Fonts: Google Fonts (Lora + DM Sans)

## Project Structure

```
book-management-system/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # App header + Add Book button
│   │   ├── SearchAndFilter.jsx # Search input + genre dropdown
│   │   ├── BookList.jsx        # Grid of cards + skeleton loading
│   │   ├── BookCard.jsx        # Individual book card with actions
│   │   ├── BookForm.jsx        # Add/Edit modal form with validation
│   │   └── Toast.jsx           # Success/error notifications
│   ├── hooks/
│   │   └── useBooks.js         # Custom hook — state + API calls
│   ├── services/
│   │   └── bookService.js      # Axios-based API service layer
│   ├── App.jsx                 # Root component
│   ├── App.css                 # All styles (CSS variables + responsive)
│   └── main.jsx                # React entry point
├── db.json                     # JSON Server mock database
├── vite.config.js
└── package.json
```

## Local Setup

### Prerequisites
- Node.js v18+ and npm v9+

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/book-management-system.git
cd book-management-system
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run in development mode

Starts both the JSON Server API (port 3001) and Vite dev server (port 5173):

```bash
npm run dev
```

Open http://localhost:5173 in your browser.
The API runs at http://localhost:3001/books

### Individual commands

```bash
npm run dev:client   # Vite frontend only
npm run dev:server   # JSON Server API only
npm run build        # Production build
npm run preview      # Preview production build locally
```

## Deployment

### Deploy API — Render (Free)

1. Push your code to GitHub
2. Go to render.com > New Web Service, connect your repo
3. Build Command: `npm install`
4. Start Command: `npm run start:server`
5. Copy the Render URL (e.g. https://book-api-xyz.onrender.com)

### Deploy Frontend — Vercel

1. Go to vercel.com > New Project > import your repo
2. Add environment variable:
   - Key: VITE_API_URL
   - Value: https://book-api-xyz.onrender.com (your Render URL)
3. Deploy

### Alternative: MockAPI.io (Zero-config hosted API)

1. Go to mockapi.io and create a free project
2. Add a resource called `books` with fields: id, title, author, genre, year, description, coverColor
3. Set VITE_API_URL to your MockAPI endpoint in Vercel

### Alternative: my-json-server (GitHub-based, free)

1. Push your db.json to a public GitHub repo
2. API is available at: https://my-json-server.typicode.com/YOUR_USERNAME/YOUR_REPO
3. Set VITE_API_URL to that URL

## Environment Variables

| Variable       | Description                     | Default                  |
|----------------|---------------------------------|--------------------------|
| VITE_API_URL   | Base URL for the books REST API | http://localhost:3001    |

Create a .env file for local overrides:

```
VITE_API_URL=http://localhost:3001
```

## API Reference

The app expects a REST API at {VITE_API_URL}/books.

| Method | Endpoint     | Description       |
|--------|--------------|-------------------|
| GET    | /books       | Fetch all books   |
| POST   | /books       | Create a new book |
| PUT    | /books/:id   | Update a book     |
| DELETE | /books/:id   | Delete a book     |

### Book Schema

```json
{
  "id": "1",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Classic Fiction",
  "year": 1925,
  "description": "Optional description",
  "coverColor": "#2d6a4f"
}
```
