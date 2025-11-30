const { buildSchema } = require("graphql");

module.exports = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
    products: [Product]
  }

  type Product {
    id: ID!
    title: String!
    price: Float!
    user: User
  }

  # QUERIES
  type Query {
    users: [User]
    user(id: ID!): User

    products: [Product]
    product(id: ID!): Product
  }

  # INPUT TYPES
  input UserInput {
    name: String!
    email: String!
  }

  input ProductInput {
    title: String!
    price: Float!
    userId: ID
  }

  # MUTATIONS
  type Mutation {
    createUser(input: UserInput!): User
    updateUser(id: ID!, input: UserInput!): User
    deleteUser(id: ID!): Boolean

    createProduct(input: ProductInput!): Product
    updateProduct(id: ID!, input: ProductInput!): Product
    deleteProduct(id: ID!): Boolean
  }
`);
