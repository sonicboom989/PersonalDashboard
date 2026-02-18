const sqlite3 = require('sqlite3').verbose();
const path = require('path');


const dbPath = path.join(__dirname, 'todos.db');
const db = new sqlite3.Database(dbPath, (err)=>{
    if(err){
        console.error('Error opening database:', err);
    } else{
        console.log('Connected to SQLite database');
    }
});

//Create the todos table if it doesn't exist

db.run(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    rawText TEXT NOT NULL,
    task TEXT,
    dueDate TEXT,
    location TEXT,
    status TEXT DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    processedAt DATETIME
  )
`);

module.exports = db;