const { InlineKeyboard } = require("grammy");

function searchFullResultsKeyboard(results, page = 1) {
  const keyboard = new InlineKeyboard();

  const pageSize = 5;

  const start = (page - 1) * pageSize;

  const end = start + pageSize;

  const visibleResults = results.slice(start, end);

  visibleResults.forEach((note, index) => {
    keyboard.text(`📖 ${start + index + 1}`, `search_view_${note.id}`);
  });

  keyboard.row();

  keyboard.text("◀", "search_prev");

  keyboard.text(
    `📄 ${start + 1}-${Math.min(end, results.length)}`,
    "search_page",
  );

  keyboard.text("▶", "search_next");

  return keyboard;
}

module.exports = searchFullResultsKeyboard;
