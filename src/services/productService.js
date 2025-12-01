const Product = require("../models/Product");

module.exports = {
  getProducts: () => Product.find(),

  getProductById: (id) => Product.findById(id),

  createProduct: (input) => {
    const product = new Product(input);
    return product.save();
  },

  updateProduct: (id, input) =>
    Product.findByIdAndUpdate(id, input, { new: true }),

  deleteProduct: async (id) => {
    await Product.findByIdAndDelete(id);
    return true;
  },

  getProductsByUser: (userId) => Product.find({ userId }),
};