function renderTimeline(notes, page = 1) {
  const pageSize = 5;

  const start = (page - 1) * pageSize;

  const end = start + pageSize;

  const visibleNotes = notes.slice(start, end);

  let text = "📜 Memory Timeline\n\n";

  visibleNotes.forEach((note) => {
    const createdDate =
      note.createdAt || note.createdat
        ? new Date(note.createdAt || note.createdat).toISOString().split("T")[0]
        : "Unknown";

    text += `📅 ${createdDate}\n`;

    text += `📖 ${note.title}\n\n`;
  });

  return text;
}

module.exports = renderTimeline;
