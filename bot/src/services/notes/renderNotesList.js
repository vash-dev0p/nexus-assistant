function renderNotesList(notes) {
  let text = `🧠 Memory Library\n\n`;

  text += `📚 Total Memories: ${notes.length}\n\n`;

  text += `💡 Search by title, keyword, idea or memory number.\n\n`;

  text += `📜 Explore your past memories through Timeline.`;

  return text;
}

module.exports = renderNotesList;
