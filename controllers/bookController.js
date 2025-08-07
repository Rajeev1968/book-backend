const { Book } = require("../models");

const { Op } = require("sequelize");

 

// ✅ Get books (with optional search)

const getBooks = async (req, res) => {

  try {

    const { title, author, genre } = req.query;

    let where = {};

    if (title) where.title = { [Op.like]: `%${title}%` };

    if (author) where.author = { [Op.like]: `%${author}%` };

    if (genre) where.genre = { [Op.like]: `%${genre}%` };

 

    const books = await Book.findAll({ where });

    res.json(books);

  } catch (err) {

    console.error("Error fetching books:", err);

    res.status(500).json({ message: "Failed to fetch books" });

  }

};

 

// ✅ Create a book

const createBook = async (req, res) => {

  const book = await Book.create(req.body);

  res.status(201).json(book);

};

 

// ✅ Delete a book

const deleteBook = async (req, res) => {

  await Book.destroy({ where: { id: req.params.id } });

  res.status(204).send();

};

 

// ✅ Update a book

const updateBook = async (req, res) => {

  const book = await Book.findByPk(req.params.id);

  if (book) {

    await book.update(req.body);

    res.json(book);

  } else {

    res.status(404).json({ message: "Book not found" });

  }

};

 

module.exports = { getBooks, createBook, deleteBook, updateBook };