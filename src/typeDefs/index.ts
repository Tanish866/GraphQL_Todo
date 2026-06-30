const typeDefs = `#graphql
    type Todo{
        id: ID!
        title: String!
        completed: Boolean!
        tags: [String]!
    }
    type Query{
        getTodos: [Todo]!
    }
    type Mutation{
        addTodos(title: String!, tags: [String]!): Todo
    }
`;


export default typeDefs;