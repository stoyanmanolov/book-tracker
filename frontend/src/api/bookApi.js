import api from "./api";

export const getBooksApi = async () => {
  const res = await api.get("/books");
  return res.data;
};

export const saveBookApi = async (data) => {
  const res = await api.post("/books", data);
  return res.data;
};

export const rateBookApi = async (id, data) => {
  const res = await api.post(`/books/${id}/rate`, data);
  return res.data;
}

export const deleteBookApi = async (id) => {
  await api.delete(`/books/${id}`);
};

export const updateBookStatusApi = async (id, status) => {
  const res = await api.patch(`/books/${id}/status/${status}`);
  return res.data.book;
};

export const searchGoogleBooksApi = async (query, page = 1, limit = 5) => {
  const res = await api.get(`/books/search/google?q=${query}&page=${page}&limit=${limit}`);
  return res.data;
};