const {
  createNote,
  getNotesByUserId,
  getNoteById,
  getPreviousNoteById,
  getNextNoteById,
  deleteNoteById,
  updateNoteById,
  getNotePosition,
  searchNotesByTitle,
} = require("./noteRepository");

const { createNote: createNoteModel } = require("./noteModel");

function getSingleNote(noteId, callback) {
  getNoteById(noteId, callback);
}

function getPreviousNote(noteId, callback) {
  getPreviousNoteById(noteId, callback);
}

function getNextNote(noteId, callback) {
  getNextNoteById(noteId, callback);
}

function addNote(noteData) {
  const note = createNoteModel(noteData);

  createNote(note);

  return note;
}

function getUserNotes(userId, callback) {
  getNotesByUserId(userId, callback);
}

function deleteNote(noteId, callback) {
  deleteNoteById(noteId, callback);
}

function updateNote(noteId, content, callback) {
  updateNoteById(noteId, content, callback);
}

function getMemoryPosition(noteId, userId, callback) {
  getNotePosition(noteId, userId, callback);
}

function searchMemory(userId, query, callback) {
  searchNotesByTitle(userId, query, callback);
}

module.exports = {
  addNote,
  getUserNotes,
  getSingleNote,
  getPreviousNote,
  getNextNote,
  deleteNote,
  updateNote,
  getMemoryPosition,
  searchMemory,
};
