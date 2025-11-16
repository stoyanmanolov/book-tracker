const bookService = require('../services/bookService');

const createBook = async (req, res) => {
  try {
    const book = await bookService.createBook(req.user.id, req.body);
    res.status(201).send(book);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const { status } = req.query;
    const books = await bookService.getAllBooks(req.user.id, status);
    res.send(books);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await bookService.getBookById(req.user.id, req.params.id);
    res.send(book);
  } catch (err) {
    res.status(404).send({ message: err.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const book = await bookService.updateBook(req.user.id, req.params.id, req.body);
    res.send(book);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    await bookService.deleteBook(req.user.id, req.params.id);
    res.send({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(404).send({ message: err.message });
  }
};

const rateBook = async (req, res) => {
  try {
    const result = await bookService.rateBook(req.user.id, req.params.id, req.body.rating);
    res.send({ message: "Book rated successfully", rating: result });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const getBooksByStatus = async (req, res) => {
  try {
    const book = await bookService.getBooksByStatus(
      req.user.id,
      req.params.status
    );
    res.send(book);
  } catch (err) {
    res.status(404).send({ message: err.message });
  }
};

const updateBookStatus = async (req, res) => {
  try {
    const book = await bookService.updateBookStatus(
      req.user.id,
      req.params.id,
      req.params.status
    );
    res.send({ message: "Book status updated successfully", book });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const searchGoogleBooks = async (req, res) => {
  try {
    const results = await bookService.searchGoogleBooks(req.query.q);
    res.send(results);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  rateBook,
  searchGoogleBooks,
  getBooksByStatus,
  updateBookStatus
};