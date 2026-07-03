import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookCatalog from "./pages/BookCatalog";
import BorrowerDashboard from "./pages/BorrowerDashboard";
import ClerkDashboard from "./pages/ClerkDashboard";
import LibrarianDashboard from "./pages/LibrarianDashboard";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/books" element={<BookCatalog />} />

        <Route
          path="/dashboard/borrower"
          element={
            <ProtectedRoute allowedRoles={["BORROWER"]}>
              <BorrowerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/clerk"
          element={
            <ProtectedRoute allowedRoles={["CLERK", "LIBRARIAN", "ADMIN"]}>
              <ClerkDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/librarian"
          element={
            <ProtectedRoute allowedRoles={["LIBRARIAN", "ADMIN"]}>
              <LibrarianDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}
