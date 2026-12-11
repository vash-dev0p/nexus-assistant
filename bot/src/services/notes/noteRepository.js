const db = require("../../database/database");

async function createNote(note) {
  try {
    await db.query(
      `
      INSERT INTO notes (
        userId,
        title,
        coreThought,
        content,
        inputMethod,
        category,
        type,
        createdAt,
        updatedAt
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      `,
      [
        note.userId,
        note.title,
        note.coreThought,
        note.content,
        note.inputMethod,
        note.category,
        note.type,
        note.createdAt,
        note.updatedAt,
      ],
    );

    console.log(`✅ Note saved: ${note.title}`);
  } catch (err) {
    console.error("❌ Error saving note:", err.message);
  }
}

async function getNotesByUserId(userId, callback) {
  try {
    const result = await db.query(
      `
      SELECT *
      FROM notes
      WHERE userId = $1
      ORDER BY id ASC
      `,
      [userId],
    );

    callback(result.rows);
  } catch (err) {
    console.error("❌ Error fetching notes:", err.message);
    callback([]);
  }
}

async function getNoteById(noteId, callback) {
  try {
    const result = await db.query(
      `
      SELECT *
      FROM notes
      WHERE id = $1
      `,
      [noteId],
    );

    callback(result.rows[0] || null);
  } catch (err) {
    console.error("❌ Error fetching note:", err.message);
    callback(null);
  }
}

async function getPreviousNoteById(noteId, callback) {
  try {
    const result = await db.query(
      `
      SELECT *
      FROM notes
      WHERE id < $1
      ORDER BY id DESC
      LIMIT 1
      `,
      [noteId],
    );

    callback(result.rows[0] || null);
  } catch (err) {
    console.error("❌ Error fetching previous note:", err.message);

    callback(null);
  }
}

async function getNextNoteById(noteId, callback) {
  try {
    const result = await db.query(
      `
      SELECT *
      FROM notes
      WHERE id > $1
      ORDER BY id ASC
      LIMIT 1
      `,
      [noteId],
    );

    callback(result.rows[0] || null);
  } catch (err) {
    console.error("❌ Error fetching next note:", err.message);

    callback(null);
  }
}

async function deleteNoteById(noteId, callback) {
  try {
    await db.query(
      `
      DELETE FROM notes
      WHERE id = $1
      `,
      [noteId],
    );

    console.log(`✅ Note deleted: ${noteId}`);
    callback(true);
  } catch (err) {
    console.error("❌ Error deleting note:", err.message);
    callback(false);
  }
}

async function updateNoteById(noteId, content, callback) {
  try {
    await db.query(
      `
      UPDATE notes
      SET content = $1,
          updatedAt = $2
      WHERE id = $3
      `,
      [content, new Date(), noteId],
    );

    console.log(`✅ Note updated: ${noteId}`);
    callback(true);
  } catch (err) {
    console.error("❌ Error updating note:", err.message);
    callback(false);
  }
}

async function getNotePosition(noteId, userId, callback) {
  try {
    const result = await db.query(
      `
      SELECT id
      FROM notes
      WHERE userId = $1
      ORDER BY id ASC
      `,
      [userId],
    );

    const notes = result.rows;

    const position =
      notes.findIndex((note) => Number(note.id) === Number(noteId)) + 1;

    callback({
      current: position,
      total: notes.length,
    });
  } catch (err) {
    console.error("❌ Error getting note position:", err.message);

    callback({
      current: 0,
      total: 0,
    });
  }
}

async function searchNotesByTitle(userId, query, callback) {
  try {
    const result = await db.query(
      `
      SELECT *
      FROM notes
      WHERE userId = $1
      AND title ILIKE $2
      ORDER BY id ASC
      `,
      [userId, `%${query}%`],
    );

    callback(result.rows);
  } catch (err) {
    console.error("❌ Error searching notes:", err.message);

    callback([]);
  }
}

module.exports = {
  createNote,
  getNotesByUserId,
  getNoteById,
  getPreviousNoteById,
  getNextNoteById,
  deleteNoteById,
  updateNoteById,
  getNotePosition,
  searchNotesByTitle,
};
