import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Request interceptor to attach JWT token
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("electros_token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor to handle blocked accounts or expired tokens
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (
            error.response &&
            (error.response.status === 401 || (error.response.status === 403 && error.response.data?.isBlocked))
        ) {
            localStorage.removeItem("electros_token");
            localStorage.removeItem("electros_user");
        }
        return Promise.reject(error);
    }
);

export default API;
