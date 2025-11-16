const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const { UserType } = require("../utils/constants");

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  googleId: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: null,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  type: {
    type: DataTypes.ENUM(...Object.values(UserType)),
    defaultValue: UserType.INTERNAL,
  },
});

module.exports = User;
