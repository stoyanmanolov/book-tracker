import api from "./api";

export const loginApi = async (credentials) => {
  const res = await api.post("/auth/login", credentials);
  return res.data;
};

export const loginWithGoogleApi = async (credentials) => {
  const res = await api.post("/auth/google", credentials);
  return res.data;
};

export const registerApi = async (userData) => {
  const res = await api.post("/auth/register", userData);
  return res.data;
};
