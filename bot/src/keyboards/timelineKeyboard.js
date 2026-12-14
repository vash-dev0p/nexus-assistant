const { InlineKeyboard } = require("grammy");

function timelineKeyboard(notes) {
  const keyboard = new InlineKeyboard();

  notes.forEach((note, index) => {
    keyboard.text(`📖 ${index + 1}`, `view_${note.id}`);

    keyboard.row();
  });

  return keyboard;
}

module.exports = timelineKeyboard;
