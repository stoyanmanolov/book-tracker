const User = require("./user");
const Book = require("./book");
const UserBooks = require("./userBooks");

const models = {
  User: User,
  Book: Book,
  UserBooks: UserBooks,
};

module.exports = models;
