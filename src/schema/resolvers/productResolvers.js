const productService = require("../../services/productService");

module.exports = {
  Query: {
    products: () => productService.getProducts(),
    product: (_, { id }) => productService.getProductById(id),
  },

  Mutation: {
    createProduct: (_, { input }) => productService.createProduct(input),
    updateProduct: (_, { id, input }) => productService.updateProduct(id, input),
    deleteProduct: (_, { id }) => productService.deleteProduct(id),
  },
};
