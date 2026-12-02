
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5177/api",
});

// Attach admin token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Do not force Content-Type globally.
    // Axios automatically sets the correct Content-Type and boundary
    // for FormData uploads. For normal JSON requests, Axios handles JSON.

    return config;
  },
  (error) => Promise.reject(error)
);

export const checkServer = async () => {
  const response = await api.get("/health");
  return response.data;
};

export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export default api;
