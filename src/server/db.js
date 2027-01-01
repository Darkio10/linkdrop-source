'use strict';
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

// Schéma de base figé (mêmes tables qu'avant la refonte).
const SCHEMA = `
CREATE TABLE IF NOT EXISTS entities (
  name TEXT NOT NULL,
  id TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (name, id)
);
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  password_hash TEXT,
  data TEXT NOT NULL,
  verified INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS tokens (
  token TEXT PRIMARY KEY,
  user_id TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS uploads (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL,
  name TEXT,
  size INTEGER,
  mime TEXT
);
CREATE TABLE IF NOT EXISTS chat_messages (
  id TEXT PRIMARY KEY,
  room TEXT,
  name TEXT,
  text TEXT,
  at TEXT
);
`;

// Requêtes préparées partagées par le backend de base et par social-server.js.
function makeQueries(db) {
  return {
    allEnt: db.prepare('SELECT id, data FROM entities WHERE name=?'),
    getEnt: db.prepare('SELECT data FROM entities WHERE name=? AND id=?'),
    putEnt: db.prepare('INSERT OR REPLACE INTO entities (name,id,data) VALUES (?,?,?)'),
    delEnt: db.prepare('DELETE FROM entities WHERE name=? AND id=?'),
    userByEmail: db.prepare('SELECT * FROM users WHERE email=?'),
    userById: db.prepare('SELECT * FROM users WHERE id=?'),
    allUsers: db.prepare('SELECT * FROM users'),
    countUsers: db.prepare('SELECT COUNT(*) AS n FROM users'),
    delUser: db.prepare('DELETE FROM users WHERE id=?'),
    putUser: db.prepare('INSERT OR REPLACE INTO users (id,email,password_hash,data,verified) VALUES (?,?,?,?,?)'),
    tokenGet: db.prepare('SELECT user_id FROM tokens WHERE token=?'),
    tokenPut: db.prepare('INSERT OR REPLACE INTO tokens (token,user_id) VALUES (?,?)'),
    tokenDel: db.prepare('DELETE FROM tokens WHERE token=?'),
    putUpload: db.prepare('INSERT OR REPLACE INTO uploads (id,path,name,size,mime) VALUES (?,?,?,?,?)'),
    getUpload: db.prepare('SELECT * FROM uploads WHERE id=?'),
    putChat: db.prepare('INSERT INTO chat_messages (id,room,name,text,at) VALUES (?,?,?,?,?)'),
    lastChat: db.prepare('SELECT * FROM chat_messages WHERE room=? ORDER BY rowid DESC LIMIT ?'),
  };
}

function openDatabase(dbPath) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(SCHEMA);
  return { db, q: makeQueries(db) };
}

module.exports = { openDatabase, makeQueries, SCHEMA };