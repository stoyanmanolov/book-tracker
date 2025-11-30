const Book = require("../models/book");
const axios = require("axios");
const UserBooks = require("../models/userBooks");
const { BookStatus } = require("../utils/constants");
const User = require("../models/user");

const createBook = async (data) => {
  const existing = await Book.findOne({ where: { id: data.id } });

  if (existing) {
    throw new Error("Book already exists")
  }

  return await Book.create(data);
};

const getAllBooks = async (userId, status) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  const where = {};
  if (status) {
    if (!Object.values(BookStatus).includes(status)) {
      throw new Error("Invalid status");
    }
    where.status = status;
  }

  const books = await user.getBooks({
    through: {
      where
    }
  });
  return books;
};

const searchGoogleBooks = async (query) => {
  const res = await axios.get(process.env.GOOGLE_SEARCH_API_URL, {
    params: { q: query, maxResults: 5 },
  });
  return res.data.items.map((item) => ({
    id: item.id,
    title: item.volumeInfo.title,
    authors: item.volumeInfo.authors?.join(", ") || "Unknown",
    publishedDate: item.volumeInfo.publishedDate || "",
    description: item.volumeInfo.description || "",
    thumbnail: item.volumeInfo.imageLinks?.thumbnail || "",
  }));
};

const assignBook = async (userId, bookId) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error(`User not found`);

  const book = await Book.findByPk(bookId);
  if (!book) throw new Error(`Book not found`);

  const hasBook = await user.hasBook(book);
  if (hasBook) throw new Error("Book is already assigned to this user");

  await user.addBook(book);

  const assignedBooks = await user.getBooks({
    where: { id: bookId },
    through: { attributes: ['status', 'rating'] }
  });

  return assignedBooks[0];
};

const rateBook = async (userId, bookId, ratingValue) => {
  const userBook = await UserBooks.findOne({
    where: { userId, bookId }
  });

  if (!userBook) {
    throw new Error("Book is not assigned to this user");
  }

  userBook.rating = ratingValue;
  await userBook.save();

  return userBook;
};

const updateBookStatus = async (userId, bookId, status) => {
  if (!Object.values(BookStatus).includes(status)) {
    throw new Error("Invalid status");
  }

  const userBook = await UserBooks.findOne({
    where: { userId, bookId }
  });

  if (!userBook) {
    throw new Error("Book is not assigned to this user");
  }

  userBook.status = status;
  await userBook.save();

  return userBook;
};

module.exports = {
  createBook,
  getAllBooks,
  assignBook,
  rateBook,
  searchGoogleBooks,
  updateBookStatus
};
