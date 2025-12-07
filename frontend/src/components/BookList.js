import React, { useContext } from "react";
import { BookContext } from "context";
import { BookCard } from "components";

function BookList() {
  const { books, rateBook, removeBook } = useContext(BookContext);

  return (
    <>
      {books.map((book) => (
        <BookCard
          key={book.id}
          totalRatings={book.rating.totalRatings}
          rating={book.rating.averageRating}
          book={book}
          onRating={rateBook}
          isRated={book.rating.currentUserRating}
          onRemove={removeBook}
          isSaved
        />
      ))}
    </>
  );
}

export default BookList;
