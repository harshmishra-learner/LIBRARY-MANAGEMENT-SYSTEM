import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const roleHome: Record<string, string> = {
    BORROWER: "/dashboard/borrower",
    CLERK: "/dashboard/clerk",
    LIBRARIAN: "/dashboard/librarian",
    ADMIN: "/dashboard/admin",
  };

  return (
    <nav className="bg-brand-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
            📚 LMS
          </Link>
          <div className="flex items-center gap-6 text-sm font-medium">
            <Link to="/books" className="hover:text-brand-100 transition">Catalog</Link>
            {user && (
              <Link to={roleHome[user.role]} className="hover:text-brand-100 transition">
                Dashboard
              </Link>
            )}
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-brand-100">
                  {user.fullName} <span className="opacity-60">({user.role})</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-brand-700 hover:bg-brand-600 px-3 py-1.5 rounded-md transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="hover:text-brand-100 transition">Login</Link>
                <Link
                  to="/register"
                  className="bg-brand-600 hover:bg-brand-500 px-3 py-1.5 rounded-md transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
