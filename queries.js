import db from './index.js'

const qGetBooksByAuthor = `
    SELECT * FROM books
    INNER JOIN authors
    ON books.author_id = authors.id
    WHERE authors.name = ?
`

const qGetAuthorsWithMinBooks = `
    SELECT authors.name, COUNT(*) AS number_of_books FROM books
    INNER JOIN authors
    ON books.author_id = authors.id
    GROUP BY author_id
    HAVING COUNT(*) > ?
`

const qGetBooksByYearRange = `
    SELECT books.title, authors.name FROM books
    INNER JOIN authors
    ON books.author_id = authors.id
    WHERE books.published_year BETWEEN ? AND ?
`

const qGetAveragePagesByAuthor = `
    SELECT authors.name, ROUND(AVG(books.pages)) AS average_pages FROM books
    INNER JOIN authors
    ON books.author_id = authors.id
    GROUP BY authors.name
    HAVING authors.name = ?
`

const qAddBook = `
    INSERT INTO books (title, author_id, published_year, pages) 
    VALUES (?, ?, ?, ?)
`

const qSearchAuthorById = `
    SELECT * FROM authors
    WHERE authors.id = ?
`

export const getBooksByAuthor = (author) => {
    const booksByAuthor = db.prepare(qGetBooksByAuthor).all(author)

    if (booksByAuthor.length > 0) {
        return booksByAuthor
    } else {
        return `No books were found for the author ${author}`
    }
}

export const getAuthorsWithMinBooks = (minBooks) => {
    const authorsWithMinBooks = db.prepare(qGetAuthorsWithMinBooks).all(minBooks)

    if (authorsWithMinBooks.length > 0) {
        return authorsWithMinBooks
    } else {
        return `No authors wrote ${minBooks} or more books`
    }
}

export const getBooksByYearRange = (startYear, endYear) => {
    const booksByYearRange = db.prepare(qGetBooksByYearRange).all(startYear, endYear)

    if (booksByYearRange.length > 0) {
        return booksByYearRange
    } else {
        return `No books were written between ${startYear} and ${endYear}`
    }
}

export const getAveragePagesByAuthor = (author) => {
    const averagePagesByAuthor = db.prepare(qGetAveragePagesByAuthor).get(author)

    if (averagePagesByAuthor) {
        return averagePagesByAuthor
    } else {
        return `No books were found for the author ${author}`
    }
}

export const addBook = (title, author_id, published_year, pages) => {
    const author = db.prepare(qSearchAuthorById).get(author_id)

    if (author) {
        return db.prepare(qAddBook).run(title, author_id, published_year, pages)
    } else {
        return `No author with ID ${author_id} was found`
    }
}