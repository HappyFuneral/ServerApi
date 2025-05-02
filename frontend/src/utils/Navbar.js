import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-blue-600 text-white p-4 flex justify-between">
            <div className="font-bold text-lg">OldMesterMC</div>
            <div className="space-x-4">
                <Link to="/" className="hover:underline">Főoldal</Link>
                <Link to="/login" className="hover:underline">Bejelentkezés</Link>
                <Link to="/register" className="hover:underline">Regisztráció</Link>
            </div>
        </nav>
    );
}