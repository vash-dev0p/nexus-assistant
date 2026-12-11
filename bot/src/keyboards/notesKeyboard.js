const { Keyboard } = require("grammy");

const notesKeyboard = new Keyboard()
  .text("🔍 Search Memory")
  .row()
  .text("📜 Memory Timeline")
  .row()
  .text("➕ Create Memory")
  .row()
  .text("🏠 Home")
  .resized();

module.exports = notesKeyboard;
