import React, { useState, useContext } from "react";
import { BookContext } from "context";
import { BookCard } from "components";

function BookSearch() {
  const { books, searchBooks, addBook, removeBook } = useContext(BookContext);
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (query.trim()) {
      const searchedBooks = (await searchBooks(query)) || [];
      setSearchResults(searchedBooks);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="d-flex mb-4">
        <input
          className="form-control me-2"
          placeholder="Search Google Books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-dark">Search</button>
      </form>

      {searchResults.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onSave={addBook}
          onRemove={removeBook}
          isSaved={books.find((b) => b.id === book.id)}
        />
      ))}
    </div>
  );
}

export default BookSearch;
