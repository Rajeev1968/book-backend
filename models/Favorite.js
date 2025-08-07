const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Favorite = sequelize.define("Favorite", {
  bookId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "favorites",
  timestamps: false
});

module.exports = Favorite;