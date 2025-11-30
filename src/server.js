const express = require("express");
const mongoose = require("mongoose");
const { graphqlHTTP } = require("express-graphql");
const morgan = require("morgan");

const schema = require("./schema/typeDefs");
const rootValue = require("./schema/resolvers");

const app = express();

app.use(morgan("dev")); 

mongoose
  .connect("mongodb://localhost:27017/graphql_demo")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true,
  })
);

app.listen(4000, () => console.log("Server running at http://localhost:4000/graphql"));
