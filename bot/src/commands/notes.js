const { getUserNotes } = require("../services/notes/noteService");

const notesKeyboard = require("../keyboards/notesKeyboard");

const noteInlineKeyboard = require("../keyboards/noteInlineKeyboard");

const renderNotesList = require("../services/notes/renderNotesList");

const memoryBrowserKeyboard = require("../keyboards/memoryBrowserKeyboard");

async function notesCommand(ctx) {
  getUserNotes(ctx.from.id, async (notes) => {
    if (notes.length === 0) {
      await ctx.reply(
        `
🧠 Memory

No memories found.

Create your first memory.
`,
        {
          reply_markup: notesKeyboard,
        },
      );

      return;
    }

    await ctx.reply(renderNotesList(notes), {
      reply_markup: memoryBrowserKeyboard(notes),
    });
  });
}

module.exports = notesCommand;
