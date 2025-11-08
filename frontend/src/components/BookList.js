import React, { useContext } from "react";
import { BookContext } from "context";
import { BookCard } from "components";

function BookList() {
  const { books, removeBook } = useContext(BookContext);
  return (
    <>
      {books.map((book) => (
        <BookCard key={book.id} book={book} onDelete={removeBook} />
      ))}
    </>
  );
}

export default BookList;