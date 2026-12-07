const db = require("./database");

async function initializeDatabase() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id BIGINT PRIMARY KEY,
        username TEXT,
        language TEXT,
        subscription TEXT,
        nxCredits INTEGER,
        registrationDate TIMESTAMP,
        lastActivity TIMESTAMP
      )
    `);

    console.log("✅ Users table ready");

    await db.query(`
      CREATE TABLE IF NOT EXISTS notes (
        id SERIAL PRIMARY KEY,
        userId BIGINT,
        title TEXT,
        coreThought TEXT,
        content TEXT,
        inputMethod TEXT,
        category TEXT,
        type TEXT,
        createdAt TIMESTAMP,
        updatedAt TIMESTAMP
      )
    `);

    console.log("✅ Notes table ready");
  } catch (err) {
    console.error("❌ Database initialization error:", err.message);
  }
}

module.exports = initializeDatabase;
