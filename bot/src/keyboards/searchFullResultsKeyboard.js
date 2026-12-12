const { InlineKeyboard } = require("grammy");

function searchFullResultsKeyboard() {
  const keyboard = new InlineKeyboard();

  keyboard.text("◀", "search_prev");

  keyboard.text("📄 1-5", "search_page");

  keyboard.text("▶", "search_next");

  return keyboard;
}

module.exports = searchFullResultsKeyboard;
