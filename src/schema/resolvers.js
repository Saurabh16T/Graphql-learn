const User = require("../models/User");
const Product = require("../models/Product");

module.exports = {
  // ===== Queries =====
  users: async () => await User.find(),
  user: async ({ id }) => await User.findById(id),

  products: async () => await Product.find(),
  product: async ({ id }) => await Product.findById(id),

  // ===== Mutations: User =====
  createUser: async ({ input }) => {
    const user = new User(input);
    return await user.save();
  },

  updateUser: async ({ id, input }) =>
    await User.findByIdAndUpdate(id, input, { new: true }),

  deleteUser: async ({ id }) => {
    await User.findByIdAndDelete(id);
    return true;
  },

  // ===== Mutations: Product =====
  createProduct: async ({ input }) => {
    const product = new Product(input);
    return await product.save();
  },

  updateProduct: async ({ id, input }) =>
    await Product.findByIdAndUpdate(id, input, { new: true }),

  deleteProduct: async ({ id }) => {
    await Product.findByIdAndDelete(id);
    return true;
  },

  // ===== Field-level Resolvers =====
  User: {
    products: async (parent) => await Product.find({ userId: parent.id }),
  },

  Product: {
    user: async (parent) => await User.findById(parent.userId),
  },
};
