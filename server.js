const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory array to store books
let books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
];
let nextId = 3; // Track next available ID

// GET /books - Retrieve all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  // Validate input
  if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
  }

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim(),
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - Update a book by ID
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author } = req.body;

  // Validate input
  if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
  }

  const bookIndex = books.findIndex(book => book.id === id);
  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  books[bookIndex] = {
    id,
    title: title.trim(),
    author: author.trim(),
  };

  res.status(200).json(books[bookIndex]);
});

// DELETE /books/:id - Remove a book by ID
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(book => book.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  const deletedBook = books.splice(bookIndex, 1)[0];
  res.status(200).json(deletedBook);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});