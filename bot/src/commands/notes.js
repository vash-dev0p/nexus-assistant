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
      console.log("NOTE FROM POSTGRES:", note);
      const createdDate =
        note.createdAt || note.createdat
          ? new Date(note.createdAt || note.createdat)
              .toISOString()
              .split("T")[0]
          : "Unknown";

      const title = note.title || "Untitled Memory";

      await ctx.reply(
        `
🧠 ${title}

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
