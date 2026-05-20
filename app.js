import { users } from "./data.js";

const findUserById = (id) => {
  const user = users.find((user) => user.id === id);

  if (!user) {
    return "Error: User not found";
  }

  const { name, email } = user;
  return `User Found — ID: ${id} | Name: ${name} | Email: ${email}`;
};

// Valid ID
console.log(findUserById(1));

// Invalid ID
console.log(findUserById(99));

