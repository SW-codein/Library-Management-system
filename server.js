const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage for books
let books = [];

// GET all books
app.get('/api/books', (req, res) => {
    res.json(books);
});

// POST add a new book
app.post('/api/books', (req, res) => {
    const book = { id: Date.now(), ...req.body };
    books.push(book);
    res.json(book);
});

// DELETE a book
app.delete('/api/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    books = books.filter(book => book.id !== id);
    res.json({ message: 'Book deleted' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});