-- Soul's knowledge about Álex. Only rows with status = 'verified' reach the model.
CREATE TABLE knowledge (
  id         TEXT PRIMARY KEY,
  project    TEXT,                       -- cella, planibu, magma… NULL when it is not about one project
  category   TEXT NOT NULL,              -- perfil, experiencia, metodo, proyectos, contacto, personal
  title_es   TEXT NOT NULL,
  title_en   TEXT NOT NULL,
  content_es TEXT NOT NULL,
  content_en TEXT NOT NULL,
  source     TEXT,                       -- where the fact comes from
  as_of      TEXT,                       -- when it was true (YYYY-MM)
  status     TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('verified', 'pending', 'archived')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Every change keeps the previous version. Triggers do it, so no code path can skip it.
CREATE TABLE knowledge_history (
  rev        INTEGER PRIMARY KEY AUTOINCREMENT,
  id         TEXT NOT NULL,
  action     TEXT NOT NULL,              -- create, update, delete
  before     TEXT,                       -- JSON of the row before the change
  changed_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX knowledge_history_id ON knowledge_history (id, rev);

CREATE TRIGGER knowledge_created AFTER INSERT ON knowledge BEGIN
  INSERT INTO knowledge_history (id, action) VALUES (NEW.id, 'create');
END;

CREATE TRIGGER knowledge_updated AFTER UPDATE ON knowledge BEGIN
  INSERT INTO knowledge_history (id, action, before) VALUES (OLD.id, 'update', json_object(
    'project', OLD.project, 'category', OLD.category, 'title_es', OLD.title_es, 'title_en', OLD.title_en,
    'content_es', OLD.content_es, 'content_en', OLD.content_en, 'source', OLD.source, 'as_of', OLD.as_of,
    'status', OLD.status, 'updated_at', OLD.updated_at));
END;

CREATE TRIGGER knowledge_deleted AFTER DELETE ON knowledge BEGIN
  INSERT INTO knowledge_history (id, action, before) VALUES (OLD.id, 'delete', json_object(
    'project', OLD.project, 'category', OLD.category, 'title_es', OLD.title_es, 'title_en', OLD.title_en,
    'content_es', OLD.content_es, 'content_en', OLD.content_en, 'source', OLD.source, 'as_of', OLD.as_of,
    'status', OLD.status, 'updated_at', OLD.updated_at));
END;
