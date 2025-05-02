// src/api/axiosInstance.ts
import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://api.oldmestermc.hu", // vagy pl. http://localhost:8080/api ha nincs proxy
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor hozzáadása
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken'); // Token lekérése a localStorage-ból
        if (token) {
            // Ha van token, hozzáadjuk az Authorization header-t
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosInstance;

export default axiosInstance;
