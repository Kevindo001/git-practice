const express = require("express");
const { getUsers, getUser, addUser, updateUser } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "API is running" });
});

app.get("/users", (req, res) => {
  res.json(getUsers());
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }
  const user = addUser({ name, email });
  res.status(201).json(user);
});

app.patch("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;
  if (email !== undefined && !email.includes("@")) {
    return res.status(400).json({ error: "email must contain @" });
  }
  const user = updateUser(id, { name, email });
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
