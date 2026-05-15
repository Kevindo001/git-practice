let users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
];

let nextId = 3;

function getUsers() {
  return users;
}

function addUser({ name, email }) {
  const user = { id: nextId++, name, email };
  users.push(user);
  return user;
}

module.exports = { getUsers, addUser };
