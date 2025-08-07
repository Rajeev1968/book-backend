const Book = require("./Book");
const Favorite = require("./Favorite");

// Define associations
Book.hasMany(Favorite, { foreignKey: "bookId" });
Favorite.belongsTo(Book, { foreignKey: "bookId" });

module.exports = { Book, Favorite };
