const { InlineKeyboard } = require("grammy");

function searchFullResultsKeyboard(results) {
  const keyboard = new InlineKeyboard();

  const visibleResults = results.slice(0, 5);

  visibleResults.forEach((note, index) => {
    keyboard.text(`📖 ${index + 1}`, `view_${note.id}`);
  });

  keyboard.row();

  keyboard.text("◀", "search_prev");

  keyboard.text("📄 1-5", "search_page");

  keyboard.text("▶", "search_next");

  return keyboard;
}

module.exports = searchFullResultsKeyboard;
