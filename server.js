const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
require("dotenv").config();
const bookRoutes = require("./routes/bookRoutes");
const favoriteRoutes = require("./routes/favoriteRoute");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/books", bookRoutes);
app.use("/api/favorites", favoriteRoutes);
sequelize.sync().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`✅ Server running on port ${process.env.PORT}`);
  });
});