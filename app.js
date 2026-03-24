const express = require('express');
const app = express();
const port = 3000;
const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 10 },
    { id: 2, title: "1984", author: "George Orwell", price: 15 },
    { id: 3, title: "To Kill a Mockingbird", author: "Harper Lee", price: 12 },
    { id: 4, title: "Moby Dick", author: "Herman Melville", price: 20 },
    { id: 5, title: "Pride and Prejudice", author: "Jane Austen", price: 8 }
];

app.get('/', (req, res) => {
     res.send("მოგესალმებით წიგნების მაღაზიაში!");
});

app.get('/books', (req, res) => {
     res.json(books);
});

app.get('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(book => book.id === id);

    if (book) {
        res.json(book);
    }
    else{
        res.status(404).send("Book not found.");
    }
})

app.get('/books', (req, res) => {
    const maxPriceParam = req.param.maxPrice;
    const maxPrice = Number(maxPriceParam);

    if (maxPriceParam) {
        const filteredBooks = books.filter(book => book.price <= maxPrice);
        res.json(filteredBooks);
    }
    else {
        res.json(books);
    }
})

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});