import React, { createContext, useState, useEffect, useContext } from "react";
import {
  getBooksApi,
  createBookApi,
  deleteBookApi,
  updateBookApi,
  searchGoogleBooksApi,
} from "api";
import { AuthContext } from "context";

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  const addBook = async (book) => {
    if (!user) return;
    const newBook = await createBookApi(book);
    setBooks((prev) => [...prev, newBook]);
  };

  const removeBook = async (id) => {
    if (!user) return;
    await deleteBookApi(id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  const updateBook = async (id, data) => {
    if (!user) return;
    const updated = await updateBookApi(id, data);
    setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
  };

  const searchBooks = async (query) => {
    if (!user) return;
    const results = await searchGoogleBooksApi(query);
    setSearchResults(results);
  };

  useEffect(() => {
    const loadBooks = async () => {
      if (!user) return;
      try {
        const data = await getBooksApi();
        setBooks(data);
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
        removeBook,
        updateBook,
        searchResults,
        searchBooks,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};
