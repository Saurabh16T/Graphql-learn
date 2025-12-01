const userService = require("../../services/userService");
const productService = require("../../services/productService");

module.exports = {
  User: {
    products: (parent) => productService.getProductsByUser(parent.id),
  },

  Product: {
    user: (parent) => userService.getUserById(parent.userId),
  },
};
