const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./user');
const { BookStatus } = require('../utils/constants');

const Book = sequelize.define('Book', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  googleId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  authors: {
    type: DataTypes.STRING,
  },
  publishedDate: {
    type: DataTypes.STRING,
  },
  description: {
    type: DataTypes.TEXT,
  },
  thumbnail: {
    type: DataTypes.STRING,
  },
  favorite: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  status: {
    type: DataTypes.ENUM(...Object.values(BookStatus)),
    defaultValue: BookStatus.WANT_TO_READ,
  },
});

Book.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' });

module.exports = Book;