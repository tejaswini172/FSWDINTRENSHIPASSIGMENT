const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to Book Store");
});

app.get("/books", (req, res) => {
    res.send("Books List: Harry Potter, Rich Dad Poor Dad");
});

app.get("/authors", (req, res) => {
    res.send("Authors List: J.K. Rowling, Robert Kiyosaki");
});

app.get("/books/1", (req, res) => {
    res.send("Book 1: Harry Potter");
});

app.get("/books/2", (req, res) => {
    res.send("Book 2: Rich Dad Poor Dad");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});