# Medcial knowledge database

SQLite schema and seed data. The six tables in `src/data/knowledge-db.json` and `database/tables/*.csv` use the same field names and primary/foreign keys as `schema.sql`. All content is a Chinese paraphrase of linked public health references, not clinically reviewed; do not use for diagnosis. No personal data. `risk` includes triggers and risk factors; `prevention` includes prevention and disease management. Empty context means no additional qualifier; missing features do not exclude disease. Sources are recorded per description and per feature link. Classification is editorial, not clinical taxonomy.

Create a new SQLite database with Python: `python database/init_db.py` (deletes and recreates `database/medcial.sqlite3` and its SQLite sidecar files; close all database connections first, and back up any local edits). Run `python database/init_db.py --check` to test in memory. Frontend still reads the JSON snapshot, not a live DB. No API server is included.

Example query: see `queries.sql`. Keep JSON, CSV and seed synchronized when editing; JSON is the frontend snapshot. Medical review is required before production publication.
