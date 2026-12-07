const { InlineKeyboard } = require("grammy");

function noteInlineKeyboard(noteId) {
  return new InlineKeyboard().text("👁 Open", `view_${noteId}`);
}

module.exports = noteInlineKeyboard;
