import db from './connections.js';

const createMode = process.argv.includes('--create-database');

if (createMode) {
    db.exec("DROP TABLE IF EXISTS users;");
}

db.exec(
    `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email VARCHAR(255) NOT NULl,
        user_password VARCHAR(255) NOT NULl
    );`
);

if (createMode) {
    db.exec("INSERT INTO users (email, user_password) VALUES ('admin', '123456');");
}