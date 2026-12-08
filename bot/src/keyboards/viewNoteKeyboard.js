const { InlineKeyboard } = require("grammy");

function viewNoteKeyboard(noteId) {
  return new InlineKeyboard()
    .text("✏ Edit", `edit_${noteId}`)
    .text("🗑 Delete", `delete_${noteId}`)
    .row()
    .text("⬅ Back", `back_${noteId}`);
}

module.exports = viewNoteKeyboard;
