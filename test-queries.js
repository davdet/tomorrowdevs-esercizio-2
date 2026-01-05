import { addBook, getBooksByAuthor, getAuthorsWithMinBooks, getAveragePagesByAuthor, getBooksByYearRange } from "./queries.js";

console.log(getBooksByAuthor('William Gibson'))
console.log(getAuthorsWithMinBooks(3))
console.log(getBooksByYearRange(2000, 2013))
console.log(getAveragePagesByAuthor('Jens Bjørneboe'))
console.log(addBook('Pattern Recognition', 1, 2003, 368))