// Minimal SQLite DAO for Electron main process
const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'data', 'db.sqlite');
const db = new Database(dbPath);

db.exec(`CREATE TABLE IF NOT EXISTS person (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL
);`);

function insertDummyPerson(name) {
  const stmt = db.prepare('INSERT INTO person (name) VALUES (?)');
  return stmt.run(name);
}

function fetchAllPersons() {
  return db.prepare('SELECT * FROM person').all();
}

module.exports = { insertDummyPerson, fetchAllPersons };
