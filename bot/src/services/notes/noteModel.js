function createNote(noteData) {
  return {
    id: noteData.id || null,

    userId: noteData.userId,

    title: noteData.title || "",

    coreThought: noteData.coreThought || noteData.title || "",

    content: noteData.content || "",

    inputMethod: noteData.inputMethod || "manual",

    category: noteData.category || "personal",

    type: noteData.type || "note",

    createdAt: new Date(),

    updatedAt: new Date(),
  };
}

module.exports = {
  createNote,
};
