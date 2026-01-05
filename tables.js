import db from './index.js'

db.pragma('foreign_keys = ON')

const createAuthorsTable = `
    CREATE TABLE authors (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        country TEXT
    )
`

const createBooksTable = `
    CREATE TABLE books (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        author_id INTEGER NOT NULL,
        published_year INTEGER,
        pages INTEGER,
        FOREIGN KEY (author_id) REFERENCES authors(id)
    )
`

db.exec(createAuthorsTable)
db.exec(createBooksTable)