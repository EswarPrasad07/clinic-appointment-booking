import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
});

api.interceptors.request.use((config) => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  if (user) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

export default api;