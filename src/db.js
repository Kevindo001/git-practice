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

function getUser(id) {
  return users.find((u) => u.id === id);
}

function updateUser(id, fields) {
  const user = users.find((u) => u.id === id);
  if (!user) return null;
  if (fields.name !== undefined) user.name = fields.name;
  if (fields.email !== undefined) user.email = fields.email;
  return user;
}

module.exports = { getUsers, getUser, addUser, updateUser };
