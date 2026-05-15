const { getUsers } = require("../src/db");

const users = getUsers();
const seen = new Set();
const duplicates = [];

for (const user of users) {
  if (seen.has(user.email)) {
    duplicates.push(user);
  } else {
    seen.add(user.email);
  }
}

for (const dup of duplicates) {
  const idx = users.indexOf(dup);
  users.splice(idx, 1);
}

console.log(`Removed ${duplicates.length} duplicate(s)`);
console.log("Remaining users:", users);
