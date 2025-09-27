const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Register new user
public_users.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  if (isValid(username)) {
    return res.status(409).json({ message: "User already exists" });
  }

  users.push({ username, password });
  return res.status(200).json({ message: "User registered successfully" });
});

public_users.get("/", async (req, res) => {
  try {
    const response = await axios.get("http://localhost:5000/booksdb");
    return res.status(200).json(response.data);
  } catch (err) {
    return res.status(500).json({ message: "Error fetching book list", error: err.message });
  }
});

public_users.get("/isbn/:isbn", async (req, res) => {
  const isbn = req.params.isbn;
  try {
    const response = await axios.get("http://localhost:5000/booksdb");
    const allBooks = response.data;
    const book = allBooks[isbn];

    if (book) {
      return res.status(200).json(book);
    } else {
      return res.status(404).json({ message: "Book not found" });
    }
  } catch (err) {
    return res.status(500).json({ message: "Error fetching book by ISBN", error: err.message });
  }
});

public_users.get("/author/:author", async (req, res) => {
  const author = req.params.author.toLowerCase();
  try {
    const response = await axios.get("http://localhost:5000/booksdb");
    const allBooks = response.data;
    const filteredBooks = Object.values(allBooks).filter(
      (book) => book.author.toLowerCase() === author
    );

    if (filteredBooks.length > 0) {
      return res.status(200).json(filteredBooks);
    } else {
      return res.status(404).json({ message: "No books found for this author" });
    }
  } catch (err) {
    return res.status(500).json({ message: "Error fetching books by author", error: err.message });
  }
});

public_users.get("/title/:title", async (req, res) => {
  const title = req.params.title.toLowerCase();
  try {
    const response = await axios.get("http://localhost:5000/booksdb");
    const allBooks = response.data;
    const filteredBooks = Object.values(allBooks).filter(
      (book) => book.title.toLowerCase() === title
    );

    if (filteredBooks.length > 0) {
      return res.status(200).json(filteredBooks);
    } else {
      return res.status(404).json({ message: "No books found with this title" });
    }
  } catch (err) {
    return res.status(500).json({ message: "Error fetching books by title", error: err.message });
  }
});

module.exports.general = public_users;
