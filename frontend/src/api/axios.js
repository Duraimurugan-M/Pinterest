import axios from "axios";
import toast from "react-hot-toast";

const isDevelopment = import.meta.env.MODE === "development";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
  timeout: 20000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const payload = error.response?.data;
    const message = payload?.message || error.message || "Request failed";
    const shouldNotify = error.config?.showToast !== false;

    if (shouldNotify) {
      toast.error(isDevelopment && payload?.details ? `${message}: check console` : message);
    }
    if (isDevelopment && shouldNotify && payload) console.error("API error", payload);
    return Promise.reject(error);
  }
);

export default api;
