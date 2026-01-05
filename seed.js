import db from './index.js'

const authors = [
    {
        name: 'William Gibson',
        country: 'USA'
    },
    {
        name: 'James S. A. Corey',
        country: 'USA'
    },
    {
        name: 'Jens Bjørneboe',
        country: 'Norway'
    }
]

const insertAuthors = db.prepare(`
    INSERT INTO authors (name, country) 
    VALUES (?, ?)
`)

const authorIdByName = {}

authors.forEach((a) => {
    const info = insertAuthors.run(a.name, a.country)
    authorIdByName[a.name] = info.lastInsertRowid
})

const books = [
    {
        title: 'Neuromancer',
        author_id: authorIdByName['William Gibson'],
        published_year: 1984,
        pages: 271
    },
    {
        title: 'Count Zero',
        author_id: authorIdByName['William Gibson'],
        published_year: 1986,
        pages: 256
    },
    {
        title: 'Mona Lisa Overdrive',
        author_id: authorIdByName['William Gibson'],
        published_year: 1988,
        pages: 251
    },
    {
        title: 'Leviathan Wakes',
        author_id: authorIdByName['James S. A. Corey'],
        published_year: 2011,
        pages: 577
    },
    {
        title: 'Caliban\'s War',
        author_id: authorIdByName['James S. A. Corey'],
        published_year: 2012,
        pages: 605
    },
    {
        title: 'Abaddon\'s Gate',
        author_id: authorIdByName['James S. A. Corey'],
        published_year: 2013,
        pages: 547
    },
    {
        title: 'Cibola Burn',
        author_id: authorIdByName['James S. A. Corey'],
        published_year: 2014,
        pages: 591
    },
    {
        title: 'Nemesis Games',
        author_id: authorIdByName['James S. A. Corey'],
        published_year: 2015,
        pages: 536
    },
    {
        title: 'Under en hårdere himmel',
        author_id: authorIdByName['Jens Bjørneboe'],
        published_year: 1957,
        pages: 233
    },
    {
        title: 'Uten en tråd',
        author_id: authorIdByName['Jens Bjørneboe'],
        published_year: 1966,
        pages: 153
    }
]

const insertBooks = db.prepare(`
    INSERT INTO books (title, author_id, published_year, pages) 
    VALUES (?, ?, ?, ?)
`)

books.forEach((b) => {
    insertBooks.run(b.title, b.author_id, b.published_year, b.pages)
})