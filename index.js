const express = require("express");
const https = require("https");
const fs = require("fs");
const path = require("path");
const { ApolloServer } = require("apollo-server-express");
const typeDefs = require("./schema/typeDefs");
const resolvers = require("./schema/resolver");
require("dotenv").config();

async function startServer() {
  const app = express();
  
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
    playground: true,
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  const PORT = process.env.PORT || 4004;
  const HOST = '0.0.0.0';

    const httpsOptions = {
    key: fs.readFileSync('/etc/letsencrypt/live/spacefaultier.de/privkey.pem'),
    cert: fs.readFileSync('/etc/letsencrypt/live/spacefaultier.de/fullchain.pem'),
    };

  https.createServer(httpsOptions, app).listen(PORT, HOST, () => {
    console.log(`🔒 HTTPS Server ready at https://spacefaultier.de:${PORT}${server.graphqlPath}`);
    console.log(`🎮 GraphQL Playground available at https://spacefaultier.de:${PORT}${server.graphqlPath}`);
  });
}

startServer().catch((error) => {
  console.error("Error starting server:", error);
});