const userService = require("../../services/userService");

module.exports = {
  Query: {
    users: () => userService.getUsers(),
    user: (_, { id }) => userService.getUserById(id),
  },

  Mutation: {
    createUser: (_, { input }) => userService.createUser(input),
    updateUser: (_, { id, input }) => userService.updateUser(id, input),
    deleteUser: (_, { id }) => userService.deleteUser(id),
  },
};
