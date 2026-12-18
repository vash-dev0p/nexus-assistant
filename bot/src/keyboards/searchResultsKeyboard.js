const { InlineKeyboard } = require("grammy");

function searchResultsKeyboard(notes) {
  const keyboard = new InlineKeyboard();

  notes.forEach((note, index) => {
    keyboard.text(`📖 ${index + 1}`, `search_view_${note.id}`);
  });

  keyboard.row();

  keyboard.text("📜 View Full Results", "search_full_results");

  return keyboard;
}

module.exports = searchResultsKeyboard;
