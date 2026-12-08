from pathlib import Path
import sqlite3
import sys

root = Path(__file__).resolve().parent
check = '--check' in sys.argv
path = root / 'medcial.sqlite3'
if not check:
    # This is a disposable generated snapshot; do not run while another process uses it.
    path.unlink(missing_ok=True)
    for suffix in ('-wal', '-shm', '-journal'):
        Path(str(path) + suffix).unlink(missing_ok=True)
with sqlite3.connect(':memory:' if check else path) as con:
    con.executescript((root / 'schema.sql').read_text(encoding='utf-8'))
    con.executescript((root / 'seed.sql').read_text(encoding='utf-8'))
    assert not con.execute('PRAGMA foreign_key_check').fetchall()
    for table in ('category','source','knowledge','knowledge_category','feature','knowledge_feature'):
        print(table, con.execute(f'SELECT COUNT(*) FROM {table}').fetchone()[0])
