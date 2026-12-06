const {
  createNote,
  getNotesByUserId,
  getNoteById,
  deleteNoteById,
  updateNoteById,
} = require("./noteRepository");

const {
  createNote: createNoteModel,
} = require("./noteModel");

function getSingleNote(noteId, callback) {
  getNoteById(noteId, callback);
}

function addNote(noteData) {
  const note = createNoteModel(noteData);

  createNote(note);

  return note;
}

function getUserNotes(userId, callback) {
  getNotesByUserId(userId, callback);
}

function deleteNote(
  noteId,
  callback
) {
  deleteNoteById(
    noteId,
    callback
  );
}

function updateNote(
  noteId,
  content,
  callback
) {
  updateNoteById(
    noteId,
    content,
    callback
  );
}

module.exports = {
  addNote,
  getUserNotes,
  getSingleNote,
  deleteNote,
  updateNote,
};