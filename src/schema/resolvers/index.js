const { merge } = require("lodash");

const userResolvers = require("./userResolvers");
const productResolvers = require("./productResolvers");
const fieldResolvers = require("./fieldResolvers");

module.exports = merge(
  {},
  userResolvers,
  productResolvers,
  fieldResolvers
);
