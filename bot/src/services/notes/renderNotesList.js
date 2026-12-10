function renderNotesList(notes) {
  let text = `🧠 Your Memory Units\n\n`;

  text += `Total: ${notes.length}\n\n`;

  notes.forEach((note, index) => {
    text += `${index + 1}. ${note.title}\n`;
  });

  return text;
}

module.exports = renderNotesList;
