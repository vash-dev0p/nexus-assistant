const { InlineKeyboard } = require("grammy");

function viewNoteKeyboard(noteId) {
  return new InlineKeyboard()
    .text("⬅ Prev", `prev_${noteId}`)
    .text("📚 Memory Book", `back_${noteId}`)
    .text("Next ➡", `next_${noteId}`)
    .row()
    .text("✏ Edit", `edit_${noteId}`)
    .text("🗑 Delete", `delete_${noteId}`);
}

module.exports = viewNoteKeyboard;
