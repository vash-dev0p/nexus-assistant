const { InlineKeyboard } = require("grammy");

function timelineKeyboard(notes, page = 1, mode = "journey") {
  const keyboard = new InlineKeyboard();

  if (notes.length === 0) {
    keyboard.text(
      mode === "journey" ? "✅ 🧭 Journey" : "🧭 Journey",
      "timeline_mode_journey",
    );

    keyboard.text(
      mode === "recent" ? "✅ ⚡ Recent" : "⚡ Recent",
      "timeline_mode_recent",
    );

    return keyboard;
  }

  const pageSize = 5;

  const start = (page - 1) * pageSize;

  const end = start + pageSize;

  const visibleNotes = notes.slice(start, end);

  visibleNotes.forEach((note, index) => {
    keyboard.text(`📖 ${start + index + 1}`, `timeline_view_${note.id}`);
  });

  keyboard.row();

  keyboard.text("◀", "timeline_prev");

  keyboard.text(
    `📄 ${start + 1}-${Math.min(end, notes.length)}`,
    "timeline_page",
  );

  keyboard.text("▶", "timeline_next");

  keyboard.row();

  keyboard.text(
    mode === "journey" ? "✅ 🧭 Journey" : "🧭 Journey",
    "timeline_mode_journey",
  );

  keyboard.text(
    mode === "recent" ? "✅ ⚡ Recent" : "⚡ Recent",
    "timeline_mode_recent",
  );

  return keyboard;
}

module.exports = timelineKeyboard;
