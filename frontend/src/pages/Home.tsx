import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="max-w-5xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
        📚 Library Management System
      </h1>
      <p className="text-slate-500 text-lg mb-8 max-w-2xl mx-auto">
        Browse the catalog, place holds, track checkouts and fines — a full-stack
        Spring Boot + React library platform with role-based access for Borrowers,
        Clerks, Librarians, and Admins.
      </p>
      <div className="flex justify-center gap-4">
        <Link to="/books" className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-medium transition">
          Browse Catalog
        </Link>
        {!user && (
          <Link to="/register" className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-6 py-3 rounded-lg font-medium transition">
            Create Account
          </Link>
        )}
      </div>
    </div>
  );
}
