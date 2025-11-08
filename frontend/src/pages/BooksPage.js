import React, { useContext } from "react";
import { BookContext } from "context";
import { BookList } from "components";

function BooksPage() {
  const { books } = useContext(BookContext);

  return (
    <div>
      <h3>📖 My Books</h3>
      {books.length === 0 ? (
        <p className="text-muted mt-3">No books yet. Try searching some!</p>
      ) : (
        <BookList />
      )}
    </div>
  );
}

export default BooksPage;