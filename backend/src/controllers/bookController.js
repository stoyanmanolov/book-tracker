const bookService = require('../services/bookService');

const saveBook = async (req, res) => {
  try {
    const book = await bookService.saveBook(req.user.id, req.body);
    res.status(201).send(book);
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const removeBook = async (req, res) => {
  try {
    const result = await bookService.removeBook(req.user.id, req.params.id);
    res.status(200).send(result);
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

const rateBook = async (req, res) => {
  try {
    const result = await bookService.rateBook(req.user.id, req.params.id, req.body.rating);
    res.send(result);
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
    const { q, page = 1, limit = 5 } = req.query;
    const results = await bookService.searchGoogleBooks(q, Number(page), Number(limit));
    res.send(results);
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

module.exports = {
  getAllBooks,
  saveBook,
  removeBook,
  rateBook,
  searchGoogleBooks,
  updateBookStatus
};