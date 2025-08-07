const express = require("express");
const { getFavorites, addFavorite } = require("../controllers/favoriteController");
const router = express.Router();

router.get("/", getFavorites);
router.post("/", addFavorite);

module.exports = router;