const { getUserNotes } = require("../services/notes/noteService");

const notesKeyboard = require("../keyboards/notesKeyboard");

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

    await ctx.reply(
      `
🧠 Memory Library

📚 Total Memories: ${notes.length}

💡 Find memories instantly with Search.

📜 Browse past ideas and thoughts with Timeline.
`,
      {
        reply_markup: notesKeyboard,
      },
    );
  });
}

module.exports = notesCommand;
