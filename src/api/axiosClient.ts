import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5000/api",  // change later when backend ready
});

// Optional auth/token support later
axiosClient.interceptors.request.use((config) => {
  // config.headers.Authorization = "Bearer token"
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API Error:", err.response?.data || err.message);
    return Promise.reject(err);
  }
);

export default axiosClient;
