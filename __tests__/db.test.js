const path = require('path');
const Database = require('better-sqlite3');

describe('SQLite DAO', () => {
  const dbPath = path.join(__dirname, '../data/test_db.sqlite');
  let db;

  beforeAll(() => {
    db = new Database(dbPath);
    db.exec(
      'CREATE TABLE IF NOT EXISTS person (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL);',
    );
  });

  afterAll(() => {
    db.close();
  });

  it('inserts and fetches a person', () => {
    const insert = db.prepare('INSERT INTO person (name) VALUES (?)');
    insert.run('Test User');
    const row = db.prepare('SELECT * FROM person WHERE name = ?').get('Test User');
    expect(row).toBeDefined();
    expect(row.name).toBe('Test User');
  });
});
