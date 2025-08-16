import axios from "axios";

const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2", // Official base
  timeout: 10000,
});

// Simple response interceptor (optional logging)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("[API ERROR]", err?.response?.status, err?.message);
    return Promise.reject(err);
  }
);

export default api;
