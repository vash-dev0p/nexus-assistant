require("dotenv").config();

const { Bot } = require("grammy");

const viewNoteKeyboard = require("./keyboards/viewNoteKeyboard");

const noteInlineKeyboard = require("./keyboards/noteInlineKeyboard");

const initializeDatabase = require("./database/initDatabase");

const {
  addNote,
  deleteNote,
  updateNote,
  getSingleNote,
  getPreviousNote,
  getNextNote,
  getUserNotes,
  getMemoryPosition,
  searchMemory,
} = require("./services/notes/noteService");

const startCommand = require("./commands/start");
const helpCommand = require("./commands/help");
const aboutCommand = require("./commands/about");

const aiCommand = require("./commands/ai");
const notesCommand = require("./commands/notes");
const automationsCommand = require("./commands/automations");
const profileCommand = require("./commands/profile");
const supportCommand = require("./commands/support");
const settingsCommand = require("./commands/settings");

const renderNotesList = require("./services/notes/renderNotesList");

const renderMemoryBook = require("./services/notes/renderMemoryBook");

const renderSearchResults = require("./services/notes/renderSearchResults");

const renderTimeline = require("./services/notes/renderTimeline");

const timelineKeyboard = require("./keyboards/timelineKeyboard");

const timelineStore = require("./services/notes/timelineStore");

const memoryBrowserKeyboard = require("./keyboards/memoryBrowserKeyboard");

const searchResultsKeyboard = require("./keyboards/searchResultsKeyboard");

const searchFullResultsKeyboard = require("./keyboards/searchFullResultsKeyboard");

const { updateLanguage } = require("./services/users/userRepository");

const { updateUserLanguage } = require("./services/users/userService");

const noteDeleteMode = require("./services/notes/deleteModeStore");

const noteEditMode = require("./services/notes/editModeStore");

const noteCreationMode = require("./services/notes/notesStore");

const searchModeStore = require("./services/notes/searchModeStore");

const searchResultsStore = require("./services/notes/searchResultsStore");

const navigationStore = require("./services/notes/navigationStore");

const memoryBookStore = require("./services/notes/memoryBookStore");

const bot = new Bot(process.env.BOT_TOKEN);

function clearMemoryInputModes(userId) {
  searchModeStore.delete(userId);
  noteCreationMode.delete(userId);
  noteDeleteMode.delete(userId);
  noteEditMode.delete(userId);
}

initializeDatabase();

bot.command("start", async (ctx) => {
  clearMemoryInputModes(ctx.from.id);

  await startCommand(ctx);
});
bot.command("help", helpCommand);
bot.command("about", aboutCommand);

bot.hears("🏠 Home", async (ctx) => {
  clearMemoryInputModes(ctx.from.id);

  await startCommand(ctx);
});

bot.hears("🤖 AI Assistant", aiCommand);

bot.hears("🧠 Memory", async (ctx) => {
  clearMemoryInputModes(ctx.from.id);

  await notesCommand(ctx);
});

bot.hears("⚡ Automations", automationsCommand);
bot.hears("👤 Profile", profileCommand);

bot.hears("❤️ Support Nexus", supportCommand);
bot.hears("⚙️ Settings", settingsCommand);

bot.hears("➕ Create Memory", async (ctx) => {
  const userId = ctx.from.id;

  clearMemoryInputModes(userId);

  noteCreationMode.set(userId, {
    state: "title",
  });

  await ctx.reply("🧠 Send memory title.");
});

bot.hears("🔍 Search Memory", async (ctx) => {
  const userId = ctx.from.id;

  clearMemoryInputModes(userId);

  searchModeStore.set(userId, true);

  await ctx.reply("🔍 Enter memory number, title, keyword or idea.");
});

bot.hears("📜 Memory Timeline", async (ctx) => {
  const userId = ctx.from.id;

  clearMemoryInputModes(userId);

  getUserNotes(userId, async (notes) => {
    const mode = "journey";

    const sortedNotes = [...notes].sort((a, b) => {
      const dateA = new Date(a.createdAt || a.createdat || 0).getTime();

      const dateB = new Date(b.createdAt || b.createdat || 0).getTime();

      const timeA = Number.isFinite(dateA) ? dateA : 0;
      const timeB = Number.isFinite(dateB) ? dateB : 0;

      return timeA - timeB || Number(a.id) - Number(b.id);
    });

    timelineStore.set(userId, {
      notes: sortedNotes,
      page: 1,
      mode: mode,
    });

    const page = 1;

    await ctx.reply(renderTimeline(sortedNotes, page, mode), {
      reply_markup: timelineKeyboard(sortedNotes, page, mode),
    });
  });
});

bot.callbackQuery(/^timeline_page$/, async (ctx) => {
  await ctx.answerCallbackQuery({
    text: "📜 Timeline Pagination",
  });
});

bot.callbackQuery(/^timeline_mode_(journey|recent)$/, async (ctx) => {
  const userId = ctx.from.id;

  const selectedMode = ctx.match[1];

  const timelineData = timelineStore.get(userId);

  if (!timelineData) {
    await ctx.answerCallbackQuery({
      text: "❌ Timeline session not found",
    });

    return;
  }

  if (timelineData.mode === selectedMode) {
    await ctx.answerCallbackQuery({
      text: "✅ Mode already active",
    });

    return;
  }

  const sortedNotes = [...timelineData.notes].reverse();

  timelineData.notes = sortedNotes;

  timelineData.page = 1;

  timelineData.mode = selectedMode;

  timelineStore.set(userId, timelineData);

  await ctx.answerCallbackQuery({
    text:
      selectedMode === "journey"
        ? "🧭 Journey Mode activated"
        : "⚡ Recent Mode activated",
  });

  await ctx.editMessageText(renderTimeline(sortedNotes, 1, selectedMode), {
    reply_markup: timelineKeyboard(sortedNotes, 1, selectedMode),
  });
});

bot.callbackQuery(/^timeline_next$/, async (ctx) => {
  const timelineData = timelineStore.get(ctx.from.id);

  if (!timelineData) {
    return;
  }

  const currentPage = timelineData.page || 1;

  const pageSize = 5;

  const maxPage = Math.ceil(timelineData.notes.length / pageSize);

  if (currentPage >= maxPage) {
    await ctx.answerCallbackQuery({
      text: "📜 Last page",
    });

    return;
  }

  const nextPage = currentPage + 1;

  timelineData.page = nextPage;

  timelineStore.set(ctx.from.id, timelineData);

  await ctx.editMessageText(
    renderTimeline(timelineData.notes, nextPage, timelineData.mode),
    {
      reply_markup: timelineKeyboard(
        timelineData.notes,
        nextPage,
        timelineData.mode,
      ),
    },
  );
});

bot.callbackQuery(/^timeline_prev$/, async (ctx) => {
  const timelineData = timelineStore.get(ctx.from.id);

  if (!timelineData) {
    return;
  }

  const currentPage = timelineData.page || 1;

  if (currentPage <= 1) {
    await ctx.answerCallbackQuery({
      text: "📜 First page",
    });

    return;
  }

  const prevPage = currentPage - 1;

  timelineData.page = prevPage;

  timelineStore.set(ctx.from.id, timelineData);

  await ctx.editMessageText(
    renderTimeline(timelineData.notes, prevPage, timelineData.mode),
    {
      reply_markup: timelineKeyboard(
        timelineData.notes,
        prevPage,
        timelineData.mode,
      ),
    },
  );
});

bot.hears("🗑 Delete Memory", async (ctx) => {
  const userId = ctx.from.id;

  clearMemoryInputModes(userId);

  noteDeleteMode.add(userId);

  await ctx.reply("🗑 Send memory ID to delete.");
});

bot.hears("✏ Edit Memory", async (ctx) => {
  const userId = ctx.from.id;

  clearMemoryInputModes(userId);

  navigationStore.set(userId, {
    source: "memory_book",
  });

  noteEditMode.set(userId, true);

  await ctx.reply("✏ Send memory ID to edit.");
});

bot.hears("🇬🇧 English", async (ctx) => {
  updateLanguage(ctx.from.id, "en");
  updateUserLanguage(ctx.from.id, "en");

  await ctx.reply("✅ Language changed to English.");
});

bot.hears("🇪🇸 Spanish", async (ctx) => {
  updateLanguage(ctx.from.id, "es");
  updateUserLanguage(ctx.from.id, "es");

  await ctx.reply("✅ Language changed to Spanish.");
});

bot.hears("🇷🇺 Russian", async (ctx) => {
  updateLanguage(ctx.from.id, "ru");
  updateUserLanguage(ctx.from.id, "ru");

  await ctx.reply("✅ Language changed to Russian.");
});

bot.hears("🇬🇪 Georgian", async (ctx) => {
  updateLanguage(ctx.from.id, "ka");
  updateUserLanguage(ctx.from.id, "ka");

  await ctx.reply("✅ Language changed to Georgian.");
});

bot.hears("ℹ️ About", aboutCommand);
bot.hears("❓ Help", helpCommand);

bot.callbackQuery(/^delete_/, async (ctx) => {
  const noteId = Number(ctx.callbackQuery.data.replace("delete_", ""));

  deleteNote(noteId, async (success) => {
    if (success) {
      await ctx.answerCallbackQuery({
        text: "✅ Memory deleted",
      });

      await ctx.editMessageText("🗑 Memory deleted.");

      await notesCommand(ctx);
    } else {
      await ctx.answerCallbackQuery({
        text: "❌ Memory not found",
      });
    }
  });
});

bot.callbackQuery(/^edit_/, async (ctx) => {
  const noteId = Number(ctx.callbackQuery.data.replace("edit_", ""));

  noteEditMode.set(ctx.from.id, noteId);

  await ctx.answerCallbackQuery({
    text: "✏ Edit mode",
  });

  await ctx.reply(
    "✏️ Edit Memory\n\n" +
      "ℹ️ Editing in Telegram is simplified.\n\n" +
      "Your new text will replace the existing memory content, not just the part you want to change.\n\n" +
      "💡 Tip: Copy your original text, make your changes, and send the complete updated version.\n\n" +
      "Advanced editing is planned for Nexus Mini App.\n\n" +
      "📝 Send your updated memory.",
    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "❌ Cancel Editing",
              callback_data: "cancel_memory_edit",
            },
          ],
        ],
      },
    },
  );
});

bot.callbackQuery("cancel_memory_edit", async (ctx) => {
  const userId = ctx.from.id;

  if (!noteEditMode.has(userId)) {
    await ctx.answerCallbackQuery({
      text: "ℹ️ No active editing session",
    });

    return;
  }

  noteEditMode.delete(userId);

  await ctx.answerCallbackQuery({
    text: "✅ Editing cancelled",
  });

  await ctx.editMessageReplyMarkup({
    inline_keyboard: [],
  });

  await ctx.reply("✅ Editing cancelled. Your memory was not changed.");
});

bot.callbackQuery(
  /^(view_|timeline_view_|search_view_|updated_view_)\d+$/,
  async (ctx) => {
    const callbackData = ctx.callbackQuery.data;

    const isTimeline = callbackData.startsWith("timeline_view_");

    const isSearch = callbackData.startsWith("search_view_");

    const isUpdatedView = callbackData.startsWith("updated_view_");

    const noteId = Number(
      callbackData.replace(
        /^(timeline_view_|search_view_|updated_view_|view_)/,
        "",
      ),
    );

    if (!isUpdatedView) {
      if (isTimeline) {
        navigationStore.set(ctx.from.id, {
          source: "timeline",
        });
      } else if (isSearch) {
        navigationStore.set(ctx.from.id, {
          source: "search_results",
        });
      } else {
        navigationStore.set(ctx.from.id, {
          source: "memory_book",
        });
      }
    }

    await ctx.answerCallbackQuery();

    getSingleNote(noteId, async (note) => {
      console.log("VIEW NOTE:", note);
      if (!note) {
        await ctx.reply("❌ Memory not found");
        return;
      }

      const createdDate =
        note.createdAt || note.createdat
          ? new Date(note.createdAt || note.createdat)
              .toISOString()
              .split("T")[0]
          : "Unknown";

      const title = note.title || "";

      const coreThought = note.coreThought || note.corethought || "";

      const inputMethod = note.inputMethod || note.inputmethod || "manual";

      const inputMethodLabel =
        inputMethod === "manual" ? "✍️ Manual Entry" : inputMethod;

      let memoryText = `🧠 ${title}\n\n`;

      if (coreThought && coreThought !== title) {
        memoryText += `💡 ${coreThought}\n\n`;
      }

      memoryText += `📝 Memory

${note.content}

📌 Context

${inputMethodLabel}

📅 ${createdDate}`;

      getMemoryPosition(
        note.id,
        note.userId || note.userid,
        async (position) => {
          memoryText += `\n\n📖 ${position.current} / ${position.total}`;

          await ctx.editMessageText(memoryText, {
            reply_markup: viewNoteKeyboard(note.id),
          });
        },
      );

      return;
    });
  },
);

bot.callbackQuery(/^back_/, async (ctx) => {
  const navigation = navigationStore.get(ctx.from.id);

  if (navigation?.source === "timeline") {
    const timelineData = timelineStore.get(ctx.from.id);

    if (!timelineData) {
      await ctx.answerCallbackQuery({
        text: "❌ Timeline session not found",
      });

      return;
    }

    const page = timelineData.page || 1;

    await ctx.editMessageText(
      renderTimeline(timelineData.notes, page, timelineData.mode),
      {
        reply_markup: timelineKeyboard(
          timelineData.notes,
          page,
          timelineData.mode,
        ),
      },
    );

    return;
  }

  if (navigation?.source === "search_results") {
    const searchData = searchResultsStore.get(ctx.from.id);

    if (!searchData) {
      await ctx.answerCallbackQuery({
        text: "❌ No search results found",
      });

      return;
    }

    const { query, results } = searchData;

    const page = searchData.page || 1;

    const text = renderSearchResults(query, results, page);

    await ctx.editMessageText(text, {
      reply_markup: searchFullResultsKeyboard(results, page),
    });

    return;
  }

  memoryBookStore.set(ctx.from.id, {
    page: 1,
  });

  getUserNotes(ctx.from.id, async (notes) => {
    await ctx.editMessageText(renderMemoryBook(notes, 1), {
      reply_markup: memoryBrowserKeyboard(notes, 1),
    });
  });
});

bot.callbackQuery(/^book_page$/, async (ctx) => {
  await ctx.answerCallbackQuery({
    text: "📚 Memory Book Pagination",
  });
});

bot.callbackQuery(/^search_full_results$/, async (ctx) => {
  navigationStore.set(ctx.from.id, {
    source: "search_results",
  });

  const searchData = searchResultsStore.get(ctx.from.id);

  if (!searchData) {
    await ctx.answerCallbackQuery({
      text: "❌ No search results found",
    });

    return;
  }

  const { query, results } = searchData;

  const page = searchData.page || 1;

  const text = renderSearchResults(query, results, page);

  await ctx.editMessageText(text, {
    reply_markup: searchFullResultsKeyboard(results, page),
  });
});

bot.callbackQuery(/^search_page$/, async (ctx) => {
  await ctx.answerCallbackQuery({
    text: "📜 Search Results Pagination",
  });
});

bot.callbackQuery(/^search_next$/, async (ctx) => {
  const searchData = searchResultsStore.get(ctx.from.id);

  if (!searchData) {
    return;
  }

  const currentPage = searchData.page || 1;

  const pageSize = 5;

  const maxPage = Math.ceil(searchData.results.length / pageSize);

  const nextPage = currentPage + 1;

  if (currentPage >= maxPage) {
    await ctx.answerCallbackQuery({
      text: "📜 Last page",
    });

    return;
  }

  searchData.page = nextPage;

  searchResultsStore.set(ctx.from.id, searchData);

  const text = renderSearchResults(
    searchData.query,
    searchData.results,
    nextPage,
  );

  await ctx.editMessageText(text, {
    reply_markup: searchFullResultsKeyboard(searchData.results, nextPage),
  });
});

bot.callbackQuery(/^search_prev$/, async (ctx) => {
  const searchData = searchResultsStore.get(ctx.from.id);

  if (!searchData) {
    return;
  }

  const currentPage = searchData.page || 1;

  if (currentPage <= 1) {
    await ctx.answerCallbackQuery({
      text: "📜 First page",
    });

    return;
  }

  const prevPage = currentPage - 1;

  searchData.page = prevPage;

  searchResultsStore.set(ctx.from.id, searchData);

  const text = renderSearchResults(
    searchData.query,
    searchData.results,
    prevPage,
  );

  await ctx.editMessageText(text, {
    reply_markup: searchFullResultsKeyboard(searchData.results, prevPage),
  });
});

bot.callbackQuery(/^book_next$/, async (ctx) => {
  const currentPage = memoryBookStore.get(ctx.from.id)?.page || 1;

  getUserNotes(ctx.from.id, async (notes) => {
    const pageSize = 5;

    const maxPage = Math.ceil(notes.length / pageSize);

    if (currentPage >= maxPage) {
      await ctx.answerCallbackQuery({
        text: "📚 Last page",
      });

      return;
    }

    const nextPage = currentPage + 1;

    memoryBookStore.set(ctx.from.id, {
      page: nextPage,
    });

    await ctx.editMessageText(renderMemoryBook(notes, nextPage), {
      reply_markup: memoryBrowserKeyboard(notes, nextPage),
    });
  });
});

bot.callbackQuery(/^book_prev$/, async (ctx) => {
  const currentPage = memoryBookStore.get(ctx.from.id)?.page || 1;

  if (currentPage <= 1) {
    await ctx.answerCallbackQuery({
      text: "📚 First page",
    });

    return;
  }

  const prevPage = currentPage - 1;

  memoryBookStore.set(ctx.from.id, {
    page: prevPage,
  });

  getUserNotes(ctx.from.id, async (notes) => {
    await ctx.editMessageText(renderMemoryBook(notes, prevPage), {
      reply_markup: memoryBrowserKeyboard(notes, prevPage),
    });
  });
});

bot.callbackQuery(/^prev_/, async (ctx) => {
  const noteId = Number(ctx.callbackQuery.data.replace("prev_", ""));

  getPreviousNote(noteId, async (note) => {
    if (!note) {
      await ctx.answerCallbackQuery({
        text: "No previous memory",
      });

      return;
    }

    const createdDate =
      note.createdAt || note.createdat
        ? new Date(note.createdAt || note.createdat).toISOString().split("T")[0]
        : "Unknown";

    const title = note.title || "";

    const coreThought = note.coreThought || note.corethought || "";

    const inputMethod = note.inputMethod || note.inputmethod || "manual";

    const inputMethodLabel =
      inputMethod === "manual" ? "✍️ Manual Entry" : inputMethod;

    let memoryText = `🧠 ${title}\n\n`;

    if (coreThought && coreThought !== title) {
      memoryText += `💡 ${coreThought}\n\n`;
    }

    memoryText += `📝 Memory

${note.content}

📌 Context

${inputMethodLabel}

📅 ${createdDate}`;

    getMemoryPosition(note.id, note.userId || note.userid, async (position) => {
      memoryText += `\n\n📖 ${position.current} / ${position.total}`;

      await ctx.editMessageText(memoryText, {
        reply_markup: viewNoteKeyboard(note.id),
      });
    });

    return;
  });
});

bot.callbackQuery(/^next_/, async (ctx) => {
  const noteId = Number(ctx.callbackQuery.data.replace("next_", ""));

  getNextNote(noteId, async (note) => {
    if (!note) {
      await ctx.answerCallbackQuery({
        text: "No next memory",
      });

      return;
    }

    const createdDate =
      note.createdAt || note.createdat
        ? new Date(note.createdAt || note.createdat).toISOString().split("T")[0]
        : "Unknown";

    const title = note.title || "";

    const coreThought = note.coreThought || note.corethought || "";

    const inputMethod = note.inputMethod || note.inputmethod || "manual";

    const inputMethodLabel =
      inputMethod === "manual" ? "✍️ Manual Entry" : inputMethod;

    let memoryText = `🧠 ${title}\n\n`;

    if (coreThought && coreThought !== title) {
      memoryText += `💡 ${coreThought}\n\n`;
    }

    memoryText += `📝 Memory

${note.content}

📌 Context

${inputMethodLabel}

📅 ${createdDate}`;

    getMemoryPosition(note.id, note.userId || note.userid, async (position) => {
      memoryText += `\n\n📖 ${position.current} / ${position.total}`;

      await ctx.editMessageText(memoryText, {
        reply_markup: viewNoteKeyboard(note.id),
      });
    });

    return;
  });
});

bot.on("message:text", async (ctx) => {
  if (searchModeStore.has(ctx.from.id)) {
    const query = ctx.message.text;

    searchModeStore.delete(ctx.from.id);

    searchMemory(ctx.from.id, query, async (results) => {
      if (results.length === 0) {
        await ctx.reply(`❌ No memories found for:\n\n${query}`);

        return;
      }

      const totalResults = results.length;

      const visibleResults = results.slice(0, 5);

      searchResultsStore.set(ctx.from.id, {
        query,
        results,
        page: 1,
      });

      let text = `🔍 Search Results\n\n`;

      visibleResults.forEach((note) => {
        text += `📖 ${note.title}\n`;
      });

      text += `\n\n📚 Found: ${totalResults} memories`;

      if (totalResults > 5) {
        text += `\n\n💡 Showing first 5 memories to keep results clear and easy to browse.`;

        text += `\n\n🔍 Use more specific keywords to narrow your search.`;

        text += `\n\n📜 Full Results mode will be available for exploring all matching memories.`;
      }

      await ctx.reply(text, {
        reply_markup: searchResultsKeyboard(visibleResults),
      });
    });

    return;
  }

  if (noteDeleteMode.has(ctx.from.id)) {
    const noteId = Number(ctx.message.text);

    deleteNote(noteId, async (success) => {
      noteDeleteMode.delete(ctx.from.id);

      if (success) {
        await ctx.reply("✅ Memory deleted.");

        await notesCommand(ctx);
      } else {
        await ctx.reply("❌ Memory not found.");
      }
    });

    return;
  }
  if (noteEditMode.has(ctx.from.id)) {
    const currentValue = noteEditMode.get(ctx.from.id);

    if (currentValue === true) {
      const noteId = Number(ctx.message.text);

      noteEditMode.set(ctx.from.id, noteId);

      await ctx.reply(
        "✏️ Edit Memory\n\n" +
          "ℹ️ Editing in Telegram is simplified.\n\n" +
          "Your new text will replace the existing memory content, not just the part you want to change.\n\n" +
          "💡 Tip: Copy your original text, make your changes, and send the complete updated version.\n\n" +
          "Advanced editing is planned for Nexus Mini App.\n\n" +
          "📝 Send your updated memory.",
      );

      return;
    }

    const noteId = currentValue;

    const newText = ctx.message.text;

    updateNote(noteId, newText, async (success) => {
      noteEditMode.delete(ctx.from.id);

      if (success) {
        await ctx.reply("✅ Memory updated successfully!", {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📖 View Updated Memory",
                  callback_data: `updated_view_${noteId}`,
                },
              ],
            ],
          },
        });
      } else {
        await ctx.reply("❌ Memory not found.");
      }
    });

    return;
  }

  const creationData = noteCreationMode.get(ctx.from.id);

  if (!creationData) {
    return;
  }

  if (creationData.state === "title") {
    if (ctx.message.text.length > 100) {
      await ctx.reply(
        "❌ Memory title is too long.\n\nMaximum length: 100 characters.",
      );

      return;
    }

    noteCreationMode.set(ctx.from.id, {
      state: "content",

      title: ctx.message.text,
    });

    await ctx.reply("📝 Send memory content.");

    return;
  }

  if (creationData.state === "content") {
    if (ctx.message.text.length > 2000) {
      await ctx.reply(
        "❌ Memory content is too long.\n\nMaximum length: 2000 characters.",
      );

      return;
    }

    addNote({
      userId: ctx.from.id,

      title: creationData.title,

      coreThought: creationData.title,

      content: ctx.message.text,

      inputMethod: "manual",

      category: "personal",

      type: "memory-unit",
    });

    noteCreationMode.delete(ctx.from.id);

    await ctx.reply("✅ Memory saved.");

    await notesCommand(ctx);

    return;
  }
});

bot.start();

console.log("✅ Nexus Assistant v0.7.0 - Memory Search Engine. 🚀");
