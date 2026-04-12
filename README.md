# MERN Book Inventory App

A full MERN stack application for managing book records by ISBN No.

## Features implemented

1. Insert Book details
   - Book name
   - ISBN No
   - Book title
   - Author name
   - Publisher name
2. Delete Book records based on ISBN No
3. Update Book details based on ISBN No (search and edit)
4. Display/View updated book records in tabular format

## Project structure

- `backend` - Express + MongoDB API
- `frontend` - React (Vite) UI

## Backend setup

1. Open terminal in `backend`
2. Install packages:
   ```bash
   npm install
   ```
3. Create environment file:
   - Copy `.env.example` to `.env`
4. Ensure MongoDB is running locally (or update `MONGO_URI` in `.env`)
5. Start backend:
   ```bash
   npm run dev
   ```

Backend runs on `http://localhost:5000`.

## Frontend setup

1. Open terminal in `frontend`
2. Install packages:
   ```bash
   npm install
   ```
3. Create environment file:
   - Copy `.env.example` to `.env`
4. Start frontend:
   ```bash
   npm run dev
   ```

Frontend runs on `http://localhost:5173`.

## API endpoints

- `POST /api/books` - Insert a new book
- `GET /api/books` - List all books
- `GET /api/books/:isbnNo` - Get one book by ISBN
- `PUT /api/books/:isbnNo` - Update book details by ISBN
- `DELETE /api/books/:isbnNo` - Delete a book by ISBN
