# v0.6.1 Database Migration

Add columns to notes table:

## coreThought

TEXT

## inputMethod

TEXT

Default value:

manual

---

SQL

ALTER TABLE notes
ADD COLUMN coreThought TEXT;

ALTER TABLE notes
ADD COLUMN inputMethod TEXT;
