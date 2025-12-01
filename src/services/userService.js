const User = require("../models/User");

module.exports = {
  getUsers: () => User.find(),

  getUserById: (id) => User.findById(id),

  createUser: (input) => {
    const user = new User(input);
    return user.save();
  },

  updateUser: (id, input) => 
    User.findByIdAndUpdate(id, input, { new: true }),

  deleteUser: async (id) => {
    await User.findByIdAndDelete(id);
    return true;
  },
};
