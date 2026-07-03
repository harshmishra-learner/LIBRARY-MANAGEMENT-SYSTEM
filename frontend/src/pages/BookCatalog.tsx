import { FormEvent, useEffect, useState } from "react";
import api from "../api/axios";
import BookCard from "../components/BookCard";
import { Book } from "../types";
import { useAuth } from "../context/AuthContext";

export default function BookCatalog() {
  const { user } = useAuth();
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function fetchBooks(q = "") {
    setLoading(true);
    try {
      const { data } = await api.get<Book[]>("/books", { params: q ? { query: q } : {} });
      setBooks(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  async function handleSearch(e: FormEvent) {
    e.preventDefault();
    fetchBooks(query);
  }

  async function handleHold(book: Book) {
    setMessage("");
    try {
      await api.post("/holds", { bookId: book.id });
      setMessage(`Hold placed on "${book.title}". You'll be notified when it's ready.`);
    } catch (err: any) {
      setMessage(err?.response?.data?.message || "Could not place hold.");
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Book Catalog</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, author, genre..."
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <button className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg transition">
            Search
          </button>
        </form>
      </div>

      {message && (
        <div className="bg-brand-50 text-brand-700 text-sm px-4 py-2 rounded-lg mb-4">{message}</div>
      )}

      {loading ? (
        <p className="text-slate-500">Loading books...</p>
      ) : books.length === 0 ? (
        <p className="text-slate-500">No books found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              actionLabel={user?.role === "BORROWER" && book.availableCopies === 0 ? "Place Hold" : undefined}
              onAction={user?.role === "BORROWER" ? handleHold : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
