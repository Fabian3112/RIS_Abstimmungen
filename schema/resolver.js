const db = require("../db");

const resolvers = {
  Query: {
    // Person queries
    persons: async () => {
      const [rows] = await db.query("SELECT * FROM persons");
      return rows;
    },
    person: async (_, { id }) => {
      const [rows] = await db.query("SELECT * FROM persons WHERE id = ?", [id]);
      return rows[0];
    },

    // Abstimmung queries
    abstimmungen: async () => {
      const [rows] = await db.query("SELECT * FROM abstimmung");
      return rows;
    },
    abstimmung: async (_, { id }) => {
      const [rows] = await db.query("SELECT * FROM abstimmung WHERE id = ?", [id]);
      return rows[0];
    },

    // Vote queries
    votes: async () => {
      const [rows] = await db.query("SELECT * FROM votes");
      return rows;
    },
    vote: async (_, { id }) => {
      const [rows] = await db.query("SELECT * FROM votes WHERE id = ?", [id]);
      return rows[0];
    },

    votesByPerson: async (_, { person_id }) => {
      const [rows] = await db.query("SELECT * FROM votes WHERE person_id = ?", [person_id]);
      return rows;
    },
    votesByAbstimmung: async (_, { abstimmung_id }) => {
      const [rows] = await db.query("SELECT * FROM votes WHERE abstimmung_id = ?", [abstimmung_id]);
      return rows;
    },

    // File queries
    files: async () => {
      const [rows] = await db.query("SELECT * FROM files");
      return rows;
    },
    file: async (_, { id }) => {
      const [rows] = await db.query("SELECT * FROM files WHERE id = ?", [id]);
      return rows[0];
    },
    filesByAbstimmung: async (_, { abstimmung_id }) => {
      const [rows] = await db.query("SELECT * FROM files WHERE abstimmung_id = ?", [abstimmung_id]);
      return rows;
    },
  }
};

module.exports = resolvers;