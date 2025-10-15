const users = require('../data/users');

module.exports = {
  users: () => users,
  user: ({ id }) => users.find(u => u.id === id),
  addUser: ({ name, age }) => {
    const newUser = { id: users.length + 1, name, age };
    users.push(newUser);
    return newUser;
  },
};
