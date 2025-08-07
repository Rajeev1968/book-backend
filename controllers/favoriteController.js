const { Favorite, Book } = require("../models");

 

const getFavorites = async (req, res) => {

  try {

    const favorites = await Favorite.findAll({ include: Book });

    res.json(favorites);

  } catch (err) {

    res.status(500).json({ message: "Failed to fetch favorites", error: err.message });

  }

};

 

const addFavorite = async (req, res) => {

  try {

    const { bookId } = req.body;

    const fav = await Favorite.create({ bookId });

    res.json(fav);

  } catch (err) {

    res.status(500).json({ message: "Failed to add favorite", error: err.message });

  }

};

 

module.exports = { getFavorites, addFavorite };