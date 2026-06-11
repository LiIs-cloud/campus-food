const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'campus_food.db');
const db = new Database(dbPath);

// 开启WAL模式，提升性能
db.pragma('journal_mode = WAL');

module.exports = db;
