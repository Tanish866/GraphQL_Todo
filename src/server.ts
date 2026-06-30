import mongoose from "mongoose";
import serverConfig from "./config/serverConfig";
import { ApolloServer } from "@apollo/server";
import typeDefs from "./typeDefs";
import resolvers from "./resolvers";
import { startStandaloneServer } from "@apollo/server/standalone";

const server = new ApolloServer({
    typeDefs: typeDefs,
    resolvers: resolvers
});

async function start(){
    await mongoose.connect(serverConfig.DB_URL);
    console.log("Connected to mongodb");
    const {url} = await startStandaloneServer(server, {
        listen: { port: 4000 },
    });
    
    console.log(`GraphQL server is up ${url}`);
}

start();