import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
});

export const fetchBooks = () => api.get('/books');
export const fetchBookByISBN = (isbnNo) => api.get(`/books/${isbnNo}`);
export const insertBook = (payload) => api.post('/books', payload);
export const updateBookByISBN = (isbnNo, payload) => api.put(`/books/${isbnNo}`, payload);
export const deleteBookByISBN = (isbnNo) => api.delete(`/books/${isbnNo}`);
