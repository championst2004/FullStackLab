import { useEffect, useMemo, useState } from 'react';
import {
  deleteBookByISBN,
  fetchBookByISBN,
  fetchBooks,
  insertBook,
  updateBookByISBN,
} from './api';

const initialBookState = {
  bookName: '',
  isbnNo: '',
  bookTitle: '',
  authorName: '',
  publisherName: '',
};

const initialUpdateState = {
  bookName: '',
  bookTitle: '',
  authorName: '',
  publisherName: '',
};

function App() {
  const [books, setBooks] = useState([]);
  const [bookForm, setBookForm] = useState(initialBookState);
  const [updateISBN, setUpdateISBN] = useState('');
  const [updateForm, setUpdateForm] = useState(initialUpdateState);
  const [deleteISBN, setDeleteISBN] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const tableRows = useMemo(() => {
    return books.map((book, index) => ({ ...book, serial: index + 1 }));
  }, [books]);

  const showMessage = (type, text) => {
    setMessage({ type, text });
  };

  const loadBooks = async () => {
    try {
      setLoading(true);
      const { data } = await fetchBooks();
      setBooks(data);
    } catch (error) {
      const msg = error.response?.data?.message || 'Could not load books';
      showMessage('error', msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const onBookFormChange = (event) => {
    const { name, value } = event.target;
    setBookForm((prev) => ({ ...prev, [name]: value }));
  };

  const onUpdateFormChange = (event) => {
    const { name, value } = event.target;
    setUpdateForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleInsert = async (event) => {
    event.preventDefault();
    try {
      await insertBook(bookForm);
      showMessage('success', 'Book inserted successfully.');
      setBookForm(initialBookState);
      await loadBooks();
    } catch (error) {
      const msg = error.response?.data?.message || 'Insert failed';
      showMessage('error', msg);
    }
  };

  const handleLoadForUpdate = async (event) => {
    event.preventDefault();
    if (!updateISBN.trim()) {
      showMessage('error', 'Please provide an ISBN to search.');
      return;
    }

    try {
      const { data } = await fetchBookByISBN(updateISBN.trim());
      setUpdateForm({
        bookName: data.bookName,
        bookTitle: data.bookTitle,
        authorName: data.authorName,
        publisherName: data.publisherName,
      });
      showMessage('success', `Book with ISBN ${updateISBN.trim()} loaded for update.`);
    } catch (error) {
      const msg = error.response?.data?.message || 'Could not find book';
      showMessage('error', msg);
    }
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    if (!updateISBN.trim()) {
      showMessage('error', 'Enter ISBN before updating.');
      return;
    }

    try {
      await updateBookByISBN(updateISBN.trim(), updateForm);
      showMessage('success', 'Book updated successfully.');
      setUpdateForm(initialUpdateState);
      setUpdateISBN('');
      await loadBooks();
    } catch (error) {
      const msg = error.response?.data?.message || 'Update failed';
      showMessage('error', msg);
    }
  };

  const handleDelete = async (event) => {
    event.preventDefault();
    if (!deleteISBN.trim()) {
      showMessage('error', 'Please provide ISBN to delete.');
      return;
    }

    try {
      await deleteBookByISBN(deleteISBN.trim());
      showMessage('success', 'Book deleted successfully.');
      setDeleteISBN('');
      await loadBooks();
    } catch (error) {
      const msg = error.response?.data?.message || 'Delete failed';
      showMessage('error', msg);
    }
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="eyebrow">ChampionST Library</p>
        <h1>Book Details Manager</h1>
        <p>
          Insert, update, delete, and view book records using ISBN No as the primary key.
        </p>
      </header>

      {message.text ? (
        <div className={`feedback ${message.type}`} role="status" aria-live="polite">
          {message.text}
        </div>
      ) : null}

      <section className="grid-layout">
        <article className="card">
          <h2>1. Insert Book Details</h2>
          <form onSubmit={handleInsert} className="form-grid">
            <input
              name="bookName"
              placeholder="Book name"
              value={bookForm.bookName}
              onChange={onBookFormChange}
              required
            />
            <input
              name="isbnNo"
              placeholder="ISBN No"
              value={bookForm.isbnNo}
              onChange={onBookFormChange}
              required
            />
            <input
              name="bookTitle"
              placeholder="Book title"
              value={bookForm.bookTitle}
              onChange={onBookFormChange}
              required
            />
            <input
              name="authorName"
              placeholder="Author name"
              value={bookForm.authorName}
              onChange={onBookFormChange}
              required
            />
            <input
              name="publisherName"
              placeholder="Publisher name"
              value={bookForm.publisherName}
              onChange={onBookFormChange}
              required
            />
            <button type="submit">Insert Book</button>
          </form>
        </article>

        <article className="card">
          <h2>2. Update Book by ISBN</h2>
          <form onSubmit={handleLoadForUpdate} className="inline-form">
            <input
              placeholder="Search ISBN No"
              value={updateISBN}
              onChange={(e) => setUpdateISBN(e.target.value)}
              required
            />
            <button type="submit">Load Record</button>
          </form>

          <form onSubmit={handleUpdate} className="form-grid spaced">
            <input
              name="bookName"
              placeholder="Book name"
              value={updateForm.bookName}
              onChange={onUpdateFormChange}
            />
            <input
              name="bookTitle"
              placeholder="Book title"
              value={updateForm.bookTitle}
              onChange={onUpdateFormChange}
            />
            <input
              name="authorName"
              placeholder="Author name"
              value={updateForm.authorName}
              onChange={onUpdateFormChange}
            />
            <input
              name="publisherName"
              placeholder="Publisher name"
              value={updateForm.publisherName}
              onChange={onUpdateFormChange}
            />
            <button type="submit">Update Details</button>
          </form>
        </article>

        <article className="card">
          <h2>3. Delete Book by ISBN</h2>
          <form onSubmit={handleDelete} className="inline-form">
            <input
              placeholder="ISBN No"
              value={deleteISBN}
              onChange={(e) => setDeleteISBN(e.target.value)}
              required
            />
            <button type="submit" className="danger">
              Delete Record
            </button>
          </form>
        </article>
      </section>

      <section className="table-card">
        <div className="table-header">
          <h2>4. View Book Records (Updated Details)</h2>
          <button type="button" onClick={loadBooks} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh Table'}
          </button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Book Name</th>
                <th>ISBN No</th>
                <th>Book Title</th>
                <th>Author Name</th>
                <th>Publisher Name</th>
                <th>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.length ? (
                tableRows.map((book) => (
                  <tr key={book._id}>
                    <td>{book.serial}</td>
                    <td>{book.bookName}</td>
                    <td>{book.isbnNo}</td>
                    <td>{book.bookTitle}</td>
                    <td>{book.authorName}</td>
                    <td>{book.publisherName}</td>
                    <td>{new Date(book.updatedAt).toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No records found. Add your first book.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default App;
