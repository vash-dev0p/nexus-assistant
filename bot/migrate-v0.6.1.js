const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./nexus.db");

db.run(
  "ALTER TABLE notes ADD COLUMN coreThought TEXT",
  (err) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log("✅ coreThought added");
    }
  }
);

db.run(
  "ALTER TABLE notes ADD COLUMN inputMethod TEXT",
  (err) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log("✅ inputMethod added");
    }
  }
);

db.close();