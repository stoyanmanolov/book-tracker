class BookDTO {
  constructor(book, rating) {
    this.id = book.id;
    this.title = book.title;
    this.authors = book.authors;
    this.publishedDate = book.publishedDate;
    this.description = book.description;
    this.thumbnail = book.thumbnail;

    this.rating = rating;
    this.status = book.UserBooks?.status || null;
  }
}

module.exports = BookDTO;
