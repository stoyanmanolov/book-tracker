import React, { useContext } from "react";
import { BookContext } from "context";
import { BookList } from "components";

function BooksPage() {
  const { books, sortBooks, sortOption } = useContext(BookContext);

  return (
    <div>
      <h3>📖 My Books</h3>

      {books.length > 0 && (
        <div className="mb-3 d-flex align-items-center">
          <span className="me-2">Sort by:</span>
          <select
            className="form-select w-auto"
            value={sortOption}
            onChange={(e) => sortBooks(e.target.value)}
          >
            <option value="title">Title</option>
            <option value="publishedDate">Published Date</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      )}

      {books.length === 0 ? (
        <p className="text-muted mt-3">No books yet. Try searching some!</p>
      ) : (
        <BookList />
      )}
    </div>
  );
}

export default BooksPage;
