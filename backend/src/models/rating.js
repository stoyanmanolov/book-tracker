const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const User = require("./user");
const Book = require("./book");

const Rating = sequelize.define("Rating", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 5,
    },
  },
});

User.hasMany(Rating, { foreignKey: "userId", onDelete: "CASCADE" });
Rating.belongsTo(User, { foreignKey: "userId" });

Book.hasMany(Rating, { foreignKey: "bookId", onDelete: "CASCADE" });
Rating.belongsTo(Book, { foreignKey: "bookId" });

module.exports = Rating;
