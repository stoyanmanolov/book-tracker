const BookDTO = require("../dtos/BookDTO");
const bookService = require("../services/bookService");

const saveBook = async (req, res) => {
  try {
    const book = await bookService.saveBook(req.user.id, req.body);
    const rating = await bookService.getBookRatings(req.user.id, book.id);
    const bookDTO = new BookDTO(book, rating);
    res.status(201).send({ book: bookDTO });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const removeBook = async (req, res) => {
  try {
    await bookService.removeBook(req.user.id, req.params.id);
    res.status(200).send({ message: "Book removed from user successfully" });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const getAllBooks = async (req, res) => {
  try {
    const { status } = req.query;

    const books = await bookService.getAllBooks(req.user.id, status);

    const booksDTOs = await Promise.all(
      books.map(async (book) => {
        const rating = await bookService.getBookRatings(req.user.id, book.id);
        return new BookDTO(book, rating);
      })
    );

    res.send({ books: booksDTOs });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

const rateBook = async (req, res) => {
  try {
    const book = await bookService.rateBook(
      req.user.id,
      req.params.id,
      req.body.rating
    );
    const rating = await bookService.getBookRatings(req.user.id, book.id);
    const bookDTO = new BookDTO(book, rating);
    res.send({ message: "Book rated successfully", book: bookDTO });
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
    res.send({
      message: "Book status updated successfully",
      status: book.status,
    });
  } catch (err) {
    res.status(400).send({ message: err.message });
  }
};

const searchGoogleBooks = async (req, res) => {
  try {
    const { q, page = 1, limit = 5 } = req.query;
    const results = await bookService.searchGoogleBooks(
      q,
      Number(page),
      Number(limit)
    );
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
  updateBookStatus,
};
