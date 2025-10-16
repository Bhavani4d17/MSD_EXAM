
const express = require("express");
const app = express();
app.use(express.json());
app.get("/books", (req, res) => {
  const books = [
    { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" }
  ];
  res.json(books);
});


app.post("/books", (req, res) => {
  const book = req.body;
  res.send(`New book added: ${book.title}`);
});


app.get("/users", (req, res) => {
  const users = [
    { id: 1, name: "Alice", membership: "Gold" },
    { id: 2, name: "Bob", membership: "Silver" }
  ];
  res.json(users);
});


app.post("/users", (req, res) => {
  const user = req.body;
  res.send(`New user registered: ${user.name}`);
});


app.post("/borrow", (req, res) => {
  const { userId, bookId } = req.body;
  res.send(`User ${userId} borrowed book ${bookId}`);
});


app.post("/return", (req, res) => {
  const { userId, bookId } = req.body;
  res.send(`User ${userId} returned book ${bookId}`);
});


app.get("/books/:bookId", (req, res) => {
  const { bookId } = req.params;
  res.send(`Details of book with ID: ${bookId}`);
});
app.get("/users/:userId/history", (req, res) => {
  const { userId } = req.params;
  res.send(`Borrowing history for user with ID: ${3000}`);
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${3000}`);
});
