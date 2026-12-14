function renderTimeline(notes) {
  let text = "📜 Memory Timeline\n\n";

  notes.forEach((note) => {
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
