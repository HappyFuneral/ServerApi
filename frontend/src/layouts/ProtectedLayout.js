import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";


export default function ProtectedLayout({ children }) {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const verifyToken = async () => {
            const token = localStorage.getItem("accessToken");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                await axiosInstance().get("/api/auth/validateToken", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setLoading(false);
            } catch (err) {
                console.error("Token invalid or expired", err);
                localStorage.removeItem("accessToken");
                navigate("/login");
            }
        };

        verifyToken();
    }, [navigate]);

    if (loading) {
        return <div className="p-4">Ellenőrzés...</div>;
    }

    return <>{children}</>;
}
