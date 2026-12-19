function renderTimeline(notes, page = 1, mode = "journey") {
  const pageSize = 5;

  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const visibleNotes = notes.slice(start, end);

  const totalMemories = notes.length;

  let text = "📜 Memory Timeline\n\n";

  if (mode === "journey") {
    text += "🧭 Journey Mode\n";
    text +=
      "Travel through your memories from the first recorded thought to who you are today.\n\n";
  } else if (mode === "recent") {
    text += "⚡ Recent Mode\n";
    text += "Explore your newest thoughts and memories.\n\n";
  }

  text += `📚 Total Memories: ${totalMemories}\n`;

  if (totalMemories === 0) {
    text += "\nNo memories found.";
    return text;
  }

  const rangeStart = start + 1;
  const rangeEnd = Math.min(end, totalMemories);

  text += `📖 Showing entries ${rangeStart}-${rangeEnd}\n\n`;

  visibleNotes.forEach((note, index) => {
    const rawDate = note.createdAt || note.createdat;

    let createdDate = "Unknown";

    if (rawDate) {
      const parsedDate = new Date(rawDate);

      if (Number.isFinite(parsedDate.getTime())) {
        createdDate = parsedDate.toISOString().split("T")[0];
      }
    }

    const position = start + index + 1;

    text += `📖 ${position}. [${createdDate}] ${note.title}\n`;
  });

  return text;
}

module.exports = renderTimeline;
