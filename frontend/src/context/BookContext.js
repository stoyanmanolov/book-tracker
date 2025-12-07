import React, { createContext, useState, useEffect, useContext } from "react";
import {
  getBooksApi,
  saveBookApi,
  deleteBookApi,
  searchGoogleBooksApi,
  rateBookApi,
  updateBookStatusApi,
} from "api";
import { AuthContext } from "context";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [sortOption, setSortOption] = useState("title");

  const addBook = async (book) => {
    const newBook = await saveBookApi(book);
    setBooks((prev) => [...prev, newBook]);
  };

  const removeBook = async (id) => {
    await deleteBookApi(id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  const updateBookStatus = async (id, status) => {
    const updatedBook = await updateBookStatusApi(id, status);
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: updatedBook.status } : b))
    );
  };

  const rateBook = async (id, rating) => {
    const updatedBook = await rateBookApi(id, { rating });

    setBooks((prev) =>
      prev.map((b) => {
        if (b.id === id) {
          return {
            ...b,
            rating: updatedBook.rating,
          };
        }
        return b;
      })
    );
  };

  const searchBooks = async (query, page = 1, limit = 5) => {
    return await searchGoogleBooksApi(query, page, limit);
  };

  const sortBooks = (option, booksArray) => {
    setSortOption(option);

    const target = booksArray || books;
    const sorted = [...target];

    if (option === "title") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (option === "publishedDate") {
      sorted.sort((a, b) => (a.publishedDate || "").localeCompare(b.publishedDate || ""));
    } else if (option === "rating") {
      sorted.sort((a, b) => (b.rating.averageRating || 0) - (a.rating.averageRating || 0));
    }

    setBooks(sorted);
  };


  useEffect(() => {
    const loadBooks = async () => {
      if (!user) return;
      try {
        const data = await getBooksApi();
        setBooks(data);
        sortBooks(sortOption, data);
      } catch (err) {
        console.error("Failed to load books:", err);
      }
    };

    loadBooks();
  }, [user]);

  return (
    <BookContext.Provider
      value={{
        books,
        addBook,
        rateBook,
        removeBook,
        searchBooks,
        sortBooks,
        sortOption,
        updateBookStatus,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};
