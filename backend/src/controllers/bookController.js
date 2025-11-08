const bookService = require('../services/bookService');

const createBook = async (req, res) => {
  try {
    const book = await bookService.createBook(req.user.id, req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const books = await bookService.getAllBooks(req.user.id);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await bookService.getBookById(req.user.id, req.params.id);
    res.json(book);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const book = await bookService.updateBook(req.user.id, req.params.id, req.body);
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    await bookService.deleteBook(req.user.id, req.params.id);
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// Search Google Books
const searchGoogleBooks = async (req, res) => {
  try {
    const results = await bookService.searchGoogleBooks(req.query.q);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchGoogleBooks,
};