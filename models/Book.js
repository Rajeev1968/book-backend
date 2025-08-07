const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Book = sequelize.define("Book", {
  title: DataTypes.STRING,
  author: DataTypes.STRING,
  genre: DataTypes.STRING,
  year: DataTypes.INTEGER,
  description: DataTypes.TEXT,
  coverImage: DataTypes.STRING
}, {
  tableName: "books",      // ✅ matches MySQL table
  timestamps: false        // ✅ no createdAt/updatedAt
});

module.exports = Book;