import React, { useState, useContext } from "react";
import { BookContext } from "context";
import { BookCard } from "components";

function BookSearch() {
  const { searchBooks, addBook } = useContext(BookContext);
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (query) {
      query.trim()
      const books = await searchBooks(query) || []
      setSearchResults(books)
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
        <BookCard key={book.googleId} book={book} onSave={addBook} isSearchResult />
      ))}
    </div>
  );
}

export default BookSearch;