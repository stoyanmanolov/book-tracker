const bookService = require('../services/bookService');

const createBook = async (req, res) => {
  try {
    const book = await bookService.createBook(req.body);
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

const assignBook = async (req, res) => {
  try {
    const result = await bookService.assignBook(req.user.id, req.params.id);
    res.send({ message: "Book assigned successfully", result });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const rateBook = async (req, res) => {
  try {
    const result = await bookService.rateBook(req.user.id, req.params.id, req.body.rating);
    res.send({ message: "Book rated successfully", result });
  } catch (err) {
    res.status(400).send({ message: err.message });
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
  assignBook,
  rateBook,
  searchGoogleBooks,
  updateBookStatus
};