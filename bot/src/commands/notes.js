const { getUserNotes } = require("../services/notes/noteService");

const notesKeyboard = require("../keyboards/notesKeyboard");

const noteInlineKeyboard = require("../keyboards/noteInlineKeyboard");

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
🧠 Your Memory Units

Total: ${notes.length}
`,
      {
        reply_markup: notesKeyboard,
      },
    );

    for (const note of notes) {
      const createdDate = note.createdAt.split("T")[0];

      const preview =
        note.content.length > 120
          ? note.content.slice(0, 120) + "..."
          : note.content;

      await ctx.reply(
        `
🧠 ${note.title}

💡 ${note.coreThought || note.title}

📝 ${preview}

⌨️ ${note.inputMethod || "manual"}

📅 ${createdDate}
 `,
        {
          reply_markup: noteInlineKeyboard(note.id),
        },
      );
    }
  });
}

module.exports = notesCommand;
