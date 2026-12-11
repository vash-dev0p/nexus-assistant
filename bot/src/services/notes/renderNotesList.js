function renderNotesList(notes) {
  let text = `🧠 Memory Library\n\n`;

  text += `📚 Total Memories: ${notes.length}\n\n`;

  const numbers = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];

  notes.forEach((note, index) => {
    const number = numbers[index] || `${index + 1}.`;

    text += `${number} ${note.title}\n`;
  });

  return text;
}

module.exports = renderNotesList;
