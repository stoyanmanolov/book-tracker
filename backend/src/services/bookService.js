const Book = require("../models/book");
const axios = require("axios");
const Rating = require("../models/rating");
const { BookStatus } = require("../utils/constants");

const GOOGLE_API_URL = "https://www.googleapis.com/books/v1/volumes";

const createBook = async (userId, data) => {
  return await Book.create({ ...data, userId });
};

const getAllBooks = async (userId, status) => {
  const where = { userId };
  if (status) {
    if (!Object.values(BookStatus).includes(status)) {
      throw new Error("Invalid status");
    }
    where.status = status;
  }

  return await Book.findAll({ where });
};

const getBookById = async (userId, id) => {
  const book = await Book.findOne({ where: { id, userId } });
  if (!book) throw new Error("Book not found");
  return book;
};

const updateBook = async (userId, id, data) => {
  const book = await getBookById(userId, id);
  await book.update(data);
  return book;
};

const deleteBook = async (userId, id) => {
  const book = await getBookById(userId, id);
  await book.destroy();
  return true;
};

const searchGoogleBooks = async (query) => {
  const res = await axios.get(GOOGLE_API_URL, {
    params: { q: query, maxResults: 5 },
  });
  return res.data.items.map((item) => ({
    googleId: item.id,
    title: item.volumeInfo.title,
    authors: item.volumeInfo.authors?.join(", ") || "Unknown",
    publishedDate: item.volumeInfo.publishedDate || "",
    description: item.volumeInfo.description || "",
    thumbnail: item.volumeInfo.imageLinks?.thumbnail || "",
  }));
};

const rateBook = async (userId, bookId, ratingValue) => {
  const existing = await Rating.findOne({ where: { userId, bookId } });

  if (existing) {
    existing.rating = ratingValue;
    await existing.save();
    return existing;
  }

  return await Rating.create({ userId, bookId, rating: ratingValue });
};

const getBooksByStatus = async (userId, status) => {
  if (!Object.values(BookStatus).includes(status)) {
    throw new Error("Invalid status");
  }

  const book = await Book.findAll({ where: { userId, status } });
  if (!book) throw new Error("Book not found with this status");

  return book;
};

const updateBookStatus = async (userId, bookId, status) => {
  if (!Object.values(BookStatus).includes(status)) {
    throw new Error("Invalid status");
  }

  const book= await Book.findOne({ where: { id: bookId, userId } });
  if (!book) throw new Error("Book not found");

  book.status = status;
  await book.save();

  return book;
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
