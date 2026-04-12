const express = require('express');
const {
  createBook,
  deleteBookByISBN,
  getAllBooks,
  getBookByISBN,
  updateBookByISBN,
} = require('../controllers/bookController');

const router = express.Router();

router.get('/', getAllBooks);
router.get('/:isbnNo', getBookByISBN);
router.post('/', createBook);
router.put('/:isbnNo', updateBookByISBN);
router.delete('/:isbnNo', deleteBookByISBN);

module.exports = router;
