const { InlineKeyboard } = require("grammy");

function memoryBrowserKeyboard(notes) {
  const keyboard = new InlineKeyboard();

  notes.forEach((note, index) => {
    keyboard.text(`📖 ${index + 1}`, `view_${note.id}`).row();
  });

  return keyboard;
}

module.exports = memoryBrowserKeyboard;
