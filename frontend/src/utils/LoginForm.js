// components/LoginForm.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";

export default function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await axiosInstance.post("/api/auth/login", {
                username,
                password,
            });

            const accessToken = response.data.accessToken;
            localStorage.setItem("accessToken", accessToken);
            console.log(accessToken)
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Bejelentkezési hiba");
        }
    };

    return (
        <form onSubmit={handleLogin} className="space-y-4">
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border p-2 w-full"
                required
            />
            <input
                type="password"
                placeholder="Jelszó"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2 w-full"
                required
            />
            {error && <p className="text-red-500">{error}</p>}
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
                Bejelentkezés
            </button>
        </form>
    );
}
