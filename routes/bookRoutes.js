const express = require("express");
const { getBooks, createBook, deleteBook, updateBook } = require("../controllers/bookController");
const router = express.Router();

router.get("/", getBooks);
router.post("/", createBook);
router.put("/:id", updateBook);        // 👈 add this line
router.delete("/:id", deleteBook);

module.exports = router;