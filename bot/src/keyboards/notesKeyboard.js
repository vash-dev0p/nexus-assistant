const { Keyboard } = require("grammy");

const notesKeyboard = new Keyboard()
  .text("➕ Create Memory")
  .row()
  .text("🔍 Search Memory")
  .row()
  .text("🏠 Home")
  .resized();

module.exports = notesKeyboard;
