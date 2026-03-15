const { gql } = require("apollo-server-express");

const typeDefs = gql`
  scalar DateTime
  
  type Person {
    id: ID!
    name: String!
    title: String
    party: String
    age: Int
    foto_url: String
    votes: [Vote]
  }

  type Abstimmung {
    id: ID!
    topic: String!
    summary: String
    date: DateTime
    votes: [Vote]
    files: [File]
  }

  type Vote {
    id: ID!
    person_id: Int!
    abstimmung_id: Int!
    vote: String!
    person: Person
    abstimmung: Abstimmung
  }

  type File {
    id: ID!
    abstimmung_id: Int!
    file_url: String!
    description: String
    abstimmung: Abstimmung
  }

  input PersonInput {
    name: String!
    title: String
    party: String
    age: Int
    foto_url: String
  }

  input AbstimmungInput {
    topic: String!
    summary: String
    date: DateTime
  }

  input VoteInput {
    person_id: Int!
    abstimmung_id: Int!
    vote: String!
  }

  input FileInput {
    abstimmung_id: Int!
    file_url: String!
    description: String
  }

  type Query {
    # Person queries
    persons: [Person]
    person(id: ID!): Person
    
    # Abstimmung queries  
    abstimmungen: [Abstimmung]
    abstimmung(id: ID!): Abstimmung
    
    # Vote queries
    votes: [Vote]
    vote(id: ID!): Vote
    votesByPerson(person_id: ID!): [Vote]
    votesByAbstimmung(abstimmung_id: ID!): [Vote]
    
    # File queries
    files: [File]
    file(id: ID!): File
    filesByAbstimmung(abstimmung_id: ID!): [File]
  }
`;

module.exports = typeDefs;