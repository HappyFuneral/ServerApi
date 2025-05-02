// src/api/axiosInstance.ts
import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://api.oldmestermc.hu", // vagy pl. http://localhost:8080/api ha nincs proxy
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosInstance;
