import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8002/api/v1",
});

// Attach the JWT token (if present) to every outgoing request.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// If the token is invalid/expired, clear local storage and notify the app.
// We dispatch a custom event instead of importing the router/context here
// to avoid a circular dependency between api.ts and the auth context.
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error?.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.dispatchEvent(new Event("auth:logout"));
        }
        return Promise.reject(error);
    }
);

export default api;
