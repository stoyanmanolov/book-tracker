const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const { BookStatus } = require("../utils/constants");
const User = require("./user");
const Book = require("./book");

const UserBooks = sequelize.define("UserBooks", {
  status: {
    type: DataTypes.ENUM(...Object.values(BookStatus)),
    defaultValue: BookStatus.WANT_TO_READ,
  },
  rating: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1,
      max: 5,
    },
  },
});

User.belongsToMany(Book, { through: UserBooks, foreignKey: "userId" });
Book.belongsToMany(User, { through: UserBooks, foreignKey: "bookId" });
// User.hasMany(UserBooks, { foreignKey: 'userId' });
// Book.hasMany(UserBooks, { foreignKey: 'bookId' });

module.exports = UserBooks;
