const Book = require("../models/book");
const axios = require("axios");
const UserBooks = require("../models/userBooks");
const { BookStatus } = require("../utils/constants");
const User = require("../models/user");

const getRating = (userId, userBooks) => {
  if (!userBooks || userBooks.length === 0) {
    return { currentUserRating: null, averageRating: null, totalRatings: [] };
  }

  const ratingsArray = userBooks
    .map((ub) => ub.rating)
    .filter((r) => r != null);

  const averageRating =
    ratingsArray.length > 0
      ? ratingsArray.reduce((sum, r) => sum + r, 0) / ratingsArray.length
      : 0;

  const currentUserRatingObj = userBooks.find((ub) => ub.userId === userId);
  const currentUserRating = currentUserRatingObj?.rating || 0;

  return { currentUserRating, averageRating, totalRatings: ratingsArray.length };
};

const saveBook = async (userId, bookData) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  let book = await Book.findOne({
    where: { id: bookData.id },
  });

  if (!book) {
    book = await Book.create(bookData);
  }

  const hasBook = await user.hasBook(book);
  if (hasBook) throw new Error("Book is already assigned to this user");

  await user.addBook(book);

  const assignedBook = await user.getBooks({
    where: { id: book.id },
    through: { attributes: ["status", "rating"] },
  });

  const userBookPivot = assignedBook[0].UserBooks;

  const allUserBooks = await UserBooks.findAll({
    where: { bookId: book.id },
    attributes: ["rating", "userId"],
  });

  return {
    ...assignedBook[0].toJSON(),
    rating: getRating(user.id, allUserBooks),
    status: userBookPivot?.status || null,
  };
};

const removeBook = async (userId, bookId) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  const book = await Book.findByPk(bookId);
  if (!book) throw new Error("Book not found");

  const hasBook = await user.hasBook(book);
  if (!hasBook) throw new Error("This book is not assigned to the user");

  await user.removeBook(book);

  const otherUsers = await book.getUsers();

  if (otherUsers.length === 0) {
    await book.destroy();
    return { message: "Book removed from user and deleted" };
  }

  return { message: "Book removed from user successfully" };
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

  const userBooks = await user.getBooks({
    through: { where, attributes: ["status", "rating"] },
  });

  const booksWithRatings = await Promise.all(
    userBooks.map(async (book) => {
      const allUserBooks = await UserBooks.findAll({
        where: { bookId: book.id },
        attributes: ["rating", "userId"],
      });

      return {
        ...book.toJSON(),
        rating: getRating(user.id, allUserBooks),
        status: book.UserBooks?.status || null,
      };
    })
  );

  return booksWithRatings;
};

const searchGoogleBooks = async (query, page = 1, limit = 5) => {
  const startIndex = (page - 1) * limit;

  const res = await axios.get(process.env.GOOGLE_SEARCH_API_URL, {
    params: {
      q: query,
      startIndex,
      maxResults: limit,
    },
  });

  return res.data.items?.map((item) => ({
    id: item.id,
    title: item.volumeInfo.title,
    authors: item.volumeInfo.authors?.join(", ") || "Unknown",
    publishedDate: item.volumeInfo.publishedDate || "",
    description: item.volumeInfo.description || "",
    thumbnail: item.volumeInfo.imageLinks?.thumbnail || "",
  })) || [];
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

  const book = await Book.findByPk(bookId, {
    include: [{ model: UserBooks, attributes: ["userId", "rating"] }]
  });

  return {
    ...book.toJSON(),
    rating: getRating(userId, book.UserBooks)
  };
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
  saveBook,
  removeBook,
  getAllBooks,
  rateBook,
  searchGoogleBooks,
  updateBookStatus
};
