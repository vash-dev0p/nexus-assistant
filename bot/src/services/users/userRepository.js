const db = require("../../database/database");

async function createUser(user) {
  try {
    await db.query(
      `
      INSERT INTO users (
        id,
        username,
        language,
        subscription,
        nxCredits,
        registrationDate,
        lastActivity
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      ON CONFLICT (id) DO NOTHING
      `,
      [
        user.id,
        user.username,
        user.language,
        user.subscription,
        user.nxCredits,
        user.registrationDate,
        user.lastActivity,
      ],
    );

    console.log(`✅ User saved: ${user.username}`);
  } catch (err) {
    console.error("❌ Error saving user:", err.message);
  }
}

async function getUserById(userId, callback) {
  try {
    const result = await db.query(
      `
      SELECT *
      FROM users
      WHERE id = $1
      `,
      [userId],
    );

    callback(result.rows[0] || null);
  } catch (err) {
    console.error("❌ Error fetching user:", err.message);
    callback(null);
  }
}

async function updateLastActivity(userId) {
  try {
    await db.query(
      `
      UPDATE users
      SET lastActivity = $1
      WHERE id = $2
      `,
      [new Date(), userId],
    );

    console.log("✅ Last activity updated");
  } catch (err) {
    console.error("❌ Error updating last activity:", err.message);
  }
}

async function updateLanguage(userId, language) {
  try {
    await db.query(
      `
      UPDATE users
      SET language = $1
      WHERE id = $2
      `,
      [language, userId],
    );

    console.log(`✅ Language updated: ${language}`);
  } catch (err) {
    console.error("❌ Error updating language:", err.message);
  }
}

module.exports = {
  createUser,
  getUserById,
  updateLastActivity,
  updateLanguage,
};
