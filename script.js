let books = [];

// Fetch all books from backend
function fetchBooks() {
    fetch('http://localhost:3000/api/books')  // Backend GET endpoint
        .then(res => res.json())
        .then(data => {
            books = data;
            renderBooks();
        })
        .catch(err => console.error('Error fetching books:', err));
}

// Add a new book
function addBook() {
    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const category = document.getElementById('category').value.trim();
    const copies = parseInt(document.getElementById('copies').value);

    if (!title || !author || !category || !copies) {
        alert("Please fill all fields");
        return;
    }

    const book = { title, author, category, copies };

    fetch('http://localhost:3000/api/books', {  // Backend POST endpoint
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book)
    })
    .then(() => fetchBooks())
    .catch(err => console.error('Error adding book:', err));

    // Clear form
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
    document.getElementById('category').value = '';
    document.getElementById('copies').value = '';
}

// Delete a book
function deleteBook(id) {
    fetch(`http://localhost:3000/api/books/${id}`, { method: 'DELETE' }) // Backend DELETE
        .then(() => fetchBooks())
        .catch(err => console.error('Error deleting book:', err));
}

// Render books in table
function renderBooks() {
    const tbody = document.querySelector('#booksTable tbody');
    tbody.innerHTML = '';
    books.forEach(book => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.category}</td>
            <td>${book.copies}</td>
            <td><button onclick="deleteBook(${book.id})">Delete</button></td>
        `;
        tbody.appendChild(tr);
    });
}

// Initial fetch
fetchBooks();