import React, { useState, useContext } from "react";
import { BookContext } from "context";
import { BookCard } from "components";

function BookSearch() {
  const { books, searchBooks, addBook, removeBook } = useContext(BookContext);
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);

  const limit = 5;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const results = await searchBooks(query, 1, limit);
      setSearchResults(results);
      setPage(1);
      setHasMore(results.length === limit);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = async () => {
    setLoading(true);
    try {
      const nextPage = page + 1;
      const results = await searchBooks(query, nextPage, limit);
      setSearchResults((prev) => [...prev, ...results]);
      setPage(nextPage);
      setHasMore(results.length === limit);
    } finally {
      setLoading(false);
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
        <button className="btn btn-dark" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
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

      {hasMore && (
        <button
          className="btn btn-outline-dark mt-3"
          onClick={loadMore}
          disabled={loading}
        >
          {loading ? "Loading..." : "Load More"}
        </button>
      )}
    </div>
  );
}

export default BookSearch;
