-- What visitors ask Soul, with no trace of who asked. The text is deleted after 7 days (src/soul-questions.ts).
CREATE TABLE questions (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  day      TEXT NOT NULL,               -- YYYY-MM-DD, no time of day
  lang     TEXT NOT NULL,
  topic    TEXT NOT NULL,
  outcome  TEXT NOT NULL,
  question TEXT NOT NULL                -- without emails, phones, links or handles
);
CREATE INDEX questions_day ON questions (day);

-- Only counts, kept for good.
CREATE TABLE question_totals (
  week    TEXT NOT NULL,                -- Monday of the week, YYYY-MM-DD
  topic   TEXT NOT NULL,
  outcome TEXT NOT NULL,
  total   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (week, topic, outcome)
);
