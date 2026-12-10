function renderNotesList(notes) {
  let text = `🧠 Memory Library\n\n`;

  text += `📚 Total Memories: ${notes.length}\n\n`;

  notes.forEach((note, index) => {
    text += `${index + 1}. ${note.title}\n`;
  });

  text += `\n👇 Select a memory`;

  return text;
}

module.exports = renderNotesList;
