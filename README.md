# Abgeordneten GraphQL API

A simple GraphQL API backend for managing parliamentary members (Abgeordnete), votes (Abstimmungen), and related data.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup database tables:**
   ```bash
   # Create the database and run the SQL setup
   mysql -u your_username -p < db_setup/abgeordneten.sql
   ```

3. **Start the server:**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## Usage

Once started, the GraphQL API will be available at:
- **GraphQL Endpoint:** `http://spacefaultier.de:4004/graphql`
- **GraphQL Playground:** `http://spacefaultier.de:4004/graphql` (interactive query tool)

## Example Queries

### Get all persons
```graphql
query {
  persons {
    id
    name
    party
    age
    votes {
      vote
      abstimmung {
        topic
        date
      }
    }
  }
}
```

### Create a new person
```graphql
mutation {
  createPerson(input: {
    name: "Max Mustermann"
    title: "Dr."
    party: "CDU"
    age: 45
  }) {
    id
    name
    party
  }
}
```

### Get votes for a specific abstimmung
```graphql
query {
  abstimmung(id: "1") {
    topic
    summary
    date
    votes {
      vote
      person {
        name
        party
      }
    }
  }
}
```

## API Features

- **Complete CRUD operations** for all entities (persons, abstimmungen, votes, files)
- **Nested queries** with automatic relationship resolution
- **Flexible querying** with GraphQL's powerful query language
- **Type safety** with GraphQL schema validation