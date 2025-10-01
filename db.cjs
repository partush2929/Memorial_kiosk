// Minimal SQLite DAO for Electron main process (CommonJS)
const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'data', 'db.sqlite');
const db = new Database(dbPath);

db.exec(`CREATE TABLE IF NOT EXISTS person (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  photo TEXT
);`);

function insertDummyPerson(name) {
  const stmt = db.prepare('INSERT INTO person (name) VALUES (?)');
  return stmt.run(name);
}

function fetchAllPersons() {
  return db.prepare('SELECT * FROM person').all();
}

function insertPersonWithPhoto(name, photo) {
  const stmt = db.prepare('INSERT INTO person (name, photo) VALUES (?, ?)');
  return stmt.run(name, photo);
}

module.exports = { insertDummyPerson, fetchAllPersons, insertPersonWithPhoto };
