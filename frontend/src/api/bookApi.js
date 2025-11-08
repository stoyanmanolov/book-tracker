import api from "./api";

export const getBooksApi = async () => {
  const res = await api.get("/books");
  return res.data;
};

export const createBookApi = async (data) => {
  const res = await api.post("/books", data);
  return res.data;
};

export const deleteBookApi = async (id) => {
  await api.delete(`/books/${id}`);
};

export const updateBookApi = async (id, data) => {
  const res = await api.put(`/books/${id}`, data);
  return res.data;
};

export const searchGoogleBooksApi = async (query) => {
  const res = await api.get(`/books/search/google?q=${query}`);
  return res.data;
};