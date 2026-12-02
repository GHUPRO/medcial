from pathlib import Path
import sqlite3
import sys

root = Path(__file__).resolve().parent
check = '--check' in sys.argv
path = root / 'medcial.sqlite3'
if not check and path.exists():
    raise SystemExit('Database already exists; remove or back it up first.')
with sqlite3.connect(':memory:' if check else path) as con:
    con.executescript((root / 'schema.sql').read_text(encoding='utf-8'))
    con.executescript((root / 'seed.sql').read_text(encoding='utf-8'))
    assert not con.execute('PRAGMA foreign_key_check').fetchall()
    for table in ('category','source','knowledge','knowledge_category','feature','knowledge_feature'):
        print(table, con.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0])
