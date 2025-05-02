// components/RegisterForm.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";

export default function RegisterForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await axiosInstance.post("/api/auth/register", {
                username,
                password
            });

            const accessToken = response.data.accessToken;
            localStorage.setItem("accessToken", accessToken);
            navigate("/home");
        } catch (err) {
            setError(err.response?.data?.message || "Regisztrációs hiba");
        }
    };

    return (
        <form onSubmit={handleRegister} className="space-y-4">
            <input
                type="text"
                placeholder="Felhasználónév"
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
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
                Regisztráció
            </button>
        </form>
    );
}
