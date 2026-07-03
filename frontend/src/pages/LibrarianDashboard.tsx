import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import api from "../api/axios";
import { Book } from "../types";
import { Section, Table, Empty } from "./BorrowerDashboard";

const emptyForm = {
  title: "", author: "", genre: "", isbn: "", publisher: "",
  publicationYear: new Date().getFullYear(), totalCopies: 1,
  coverImageUrl: "", description: "",
};

export default function LibrarianDashboard() {
  const [books, setBooks] = useState<Book[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  async function loadBooks() {
    const { data } = await api.get<Book[]>("/books");
    setBooks(data);
  }

  useEffect(() => {
    loadBooks();
  }, []);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "publicationYear" || name === "totalCopies" ? Number(value) : value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      if (editingId) {
        await api.put(`/books/${editingId}`, form);
        setMessage("Book updated.");
      } else {
        await api.post("/books", form);
        setMessage("Book added to catalog.");
      }
      setForm(emptyForm);
      setEditingId(null);
      loadBooks();
    } catch (err: any) {
      setMessage(err?.response?.data?.message || "Something went wrong.");
    }
  }

  function startEdit(book: Book) {
    setEditingId(book.id);
    setForm({
      title: book.title, author: book.author, genre: book.genre || "",
      isbn: book.isbn || "", publisher: book.publisher || "",
      publicationYear: book.publicationYear || new Date().getFullYear(),
      totalCopies: book.totalCopies, coverImageUrl: book.coverImageUrl || "",
      description: book.description || "",
    });
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this book from the catalog?")) return;
    await api.delete(`/books/${id}`);
    loadBooks();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">Librarian Panel</h1>

      {message && <div className="bg-brand-50 text-brand-700 text-sm px-4 py-2 rounded-lg">{message}</div>}

      <Section title={editingId ? "Edit Book" : "Add New Book"}>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input label="Title" name="title" value={form.title} onChange={handleChange} required />
          <Input label="Author" name="author" value={form.author} onChange={handleChange} required />
          <Input label="Genre" name="genre" value={form.genre} onChange={handleChange} />
          <Input label="ISBN" name="isbn" value={form.isbn} onChange={handleChange} />
          <Input label="Publisher" name="publisher" value={form.publisher} onChange={handleChange} />
          <Input label="Publication Year" name="publicationYear" type="number" value={form.publicationYear} onChange={handleChange} />
          <Input label="Total Copies" name="totalCopies" type="number" value={form.totalCopies} onChange={handleChange} required />
          <Input label="Cover Image URL" name="coverImageUrl" value={form.coverImageUrl} onChange={handleChange} />
          <div className="sm:col-span-2">
            <label className="text-sm text-slate-600">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange}
              className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" rows={2} />
          </div>
          <div className="sm:col-span-2 flex gap-3">
            <button className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg transition">
              {editingId ? "Update Book" : "Add Book"}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}
                className="text-slate-500 text-sm px-4 py-2">Cancel</button>
            )}
          </div>
        </form>
      </Section>

      <Section title={`All Books (${books.length})`}>
        {books.length === 0 ? <Empty text="No books yet." /> : (
          <Table headers={["Title", "Author", "Copies (Avail/Total)", "Actions"]}>
            {books.map((b) => (
              <tr key={b.id} className="border-t border-slate-100">
                <td className="py-2 px-3">{b.title}</td>
                <td className="py-2 px-3">{b.author}</td>
                <td className="py-2 px-3">{b.availableCopies}/{b.totalCopies}</td>
                <td className="py-2 px-3 flex gap-3">
                  <button onClick={() => startEdit(b)} className="text-brand-600 hover:underline text-sm">Edit</button>
                  <button onClick={() => handleDelete(b.id)} className="text-red-500 hover:underline text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Section>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div>
      <label className="text-sm text-slate-600">{label}</label>
      <input {...props} className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
    </div>
  );
}
