function renderMemoryBook(notes, page = 1) {
  const pageSize = 5;

  const start = (page - 1) * pageSize;

  const end = Math.min(start + pageSize, notes.length);

  let text = `📚 Memory Book\n\n`;

  text += `📚 Total Memories: ${notes.length}\n\n`;

  text += `📖 Showing memories ${start + 1}-${end}`;

  return text;
}

module.exports = renderMemoryBook;
