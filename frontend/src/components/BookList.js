import React, { useContext } from "react";
import { BookContext } from "context";
import { BookCard } from "components";
import { BookStatusOptions } from "utils/constants";

function BookList() {
  const { books, rateBook, removeBook, updateBookStatus } = useContext(BookContext);

  const booksByStatus = BookStatusOptions.reduce((acc, status) => {
    acc[status] = books.filter((b) => b.status === status);
    return acc;
  }, {});

  return (
    <div>
      {BookStatusOptions.map((status) => (
        <div key={status} className="mb-4">
          <h5 className="mb-3">
            {status.replace("-", " ").toUpperCase()} ({booksByStatus[status]?.length || 0})
          </h5>
          {booksByStatus[status]?.length === 0 ? (
            <p className="text-muted">No books in this section</p>
          ) : (
            booksByStatus[status].map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onRating={rateBook}
                onRemove={removeBook}
                isSaved
                onStatusChange={updateBookStatus}
              />
            ))
          )}
        </div>
      ))}
    </div>
  );
}

export default BookList;
