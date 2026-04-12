const Book = require('../models/Book');

const normalizeISBN = (isbn) => isbn.trim();

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ updatedAt: -1 });
    return res.status(200).json(books);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch books', error: error.message });
  }
};

const getBookByISBN = async (req, res) => {
  try {
    const isbnNo = normalizeISBN(req.params.isbnNo);
    const book = await Book.findOne({ isbnNo });

    if (!book) {
      return res.status(404).json({ message: `No book found with ISBN ${isbnNo}` });
    }

    return res.status(200).json(book);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch book', error: error.message });
  }
};

const createBook = async (req, res) => {
  try {
    const { bookName, isbnNo, bookTitle, authorName, publisherName } = req.body;

    if (!bookName || !isbnNo || !bookTitle || !authorName || !publisherName) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const normalizedISBN = normalizeISBN(isbnNo);
    const existingBook = await Book.findOne({ isbnNo: normalizedISBN });

    if (existingBook) {
      return res.status(409).json({ message: `Book already exists with ISBN ${normalizedISBN}` });
    }

    const book = await Book.create({
      bookName: bookName.trim(),
      isbnNo: normalizedISBN,
      bookTitle: bookTitle.trim(),
      authorName: authorName.trim(),
      publisherName: publisherName.trim(),
    });

    return res.status(201).json({ message: 'Book inserted successfully', book });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to insert book', error: error.message });
  }
};

const updateBookByISBN = async (req, res) => {
  try {
    const targetISBN = normalizeISBN(req.params.isbnNo);
    const { bookName, bookTitle, authorName, publisherName } = req.body;

    const payload = {};

    if (bookName) payload.bookName = bookName.trim();
    if (bookTitle) payload.bookTitle = bookTitle.trim();
    if (authorName) payload.authorName = authorName.trim();
    if (publisherName) payload.publisherName = publisherName.trim();

    if (!Object.keys(payload).length) {
      return res.status(400).json({ message: 'At least one field is required for update' });
    }

    const updatedBook = await Book.findOneAndUpdate(
      { isbnNo: targetISBN },
      { $set: payload },
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: `No book found with ISBN ${targetISBN}` });
    }

    return res.status(200).json({ message: 'Book details updated successfully', book: updatedBook });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update book', error: error.message });
  }
};

const deleteBookByISBN = async (req, res) => {
  try {
    const isbnNo = normalizeISBN(req.params.isbnNo);
    const deletedBook = await Book.findOneAndDelete({ isbnNo });

    if (!deletedBook) {
      return res.status(404).json({ message: `No book found with ISBN ${isbnNo}` });
    }

    return res.status(200).json({ message: 'Book deleted successfully', book: deletedBook });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete book', error: error.message });
  }
};

module.exports = {
  createBook,
  deleteBookByISBN,
  getAllBooks,
  getBookByISBN,
  updateBookByISBN,
};
