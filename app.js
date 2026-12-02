
const express = require("express");
const app = express();

app.use(express.json());

let books = [
    {
        id: 1,
        title: "oliver twist",
        author: "shakespeare"
    },
    {
        id: 2,
        title: "macbeth ",
        author: "shakespeare"
    }
];

let nextId = 3;

app.get("/books", (req, res) => {
    res.status(200).json(books);
});

app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({message: "Book not found"});
    }
    res.status(200).json(book);
});

app.post("/books", (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({message: "Title and author are required"});
    }

    const newBook = {
        id: nextId++,
        title: title,
        author: author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Book not found"});
    }

    const deletedBook = books.splice(index, 1);

    res.status(200).json({message: "Book deleted successfully", book: deletedBook});
});


app.listen(8000, () => {
    console.log("Server running at 8000");
});
