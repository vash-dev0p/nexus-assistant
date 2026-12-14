function renderSearchResults(query, results, page = 1) {
  const pageSize = 5;

  const start = (page - 1) * pageSize;

  const end = Math.min(start + pageSize, results.length);

  const visibleResults = results.slice(start, end);

  let text = `📜 Full Search Results\n\n`;

  text += `🔍 Query: ${query}\n\n`;

  text += `📚 Found: ${results.length} memories\n\n`;

  text += `📖 Showing memories ${start + 1}-${end}\n\n`;

  visibleResults.forEach((note) => {
    text += `📖 ${note.title}\n`;
  });

  return text;
}

module.exports = renderSearchResults;
