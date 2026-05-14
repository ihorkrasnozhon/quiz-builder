import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error(err.message);
    } else {
        db.run('PRAGMA foreign_keys = ON', (err) => {
            if (err) console.error("Foreign Keys", err);
        });
        console.log('Connected to SQLite');
    }
});

export default db;
