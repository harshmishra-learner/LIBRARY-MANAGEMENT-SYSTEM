import { FormEvent, useEffect, useState } from "react";
import api from "../api/axios";
import { DashboardStats, User, Role } from "../types";
import { Section, Table, StatCard, Empty } from "./BorrowerDashboard";

const emptyForm = { fullName: "", email: "", password: "", phone: "", address: "" };

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [borrowers, setBorrowers] = useState<User[]>([]);
  const [staff, setStaff] = useState<User[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [role, setRole] = useState<Role>("CLERK");
  const [message, setMessage] = useState("");

  async function loadAll() {
    const [s, b, clerks, librarians] = await Promise.all([
      api.get<DashboardStats>("/dashboard/stats"),
      api.get<User[]>("/borrowers"),
      api.get<User[]>("/admin/users", { params: { role: "CLERK" } }),
      api.get<User[]>("/admin/users", { params: { role: "LIBRARIAN" } }),
    ]);
    setStats(s.data);
    setBorrowers(b.data);
    setStaff([...clerks.data, ...librarians.data]);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleCreateStaff(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/admin/staff", form, { params: { role } });
      setMessage(`${role} account created for ${form.fullName}.`);
      setForm(emptyForm);
      loadAll();
    } catch (err: any) {
      setMessage(err?.response?.data?.message || "Failed to create staff account.");
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">Admin Panel</h1>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Total Books" value={stats.totalBooks} color="bg-brand-600" />
          <StatCard label="Total Borrowers" value={stats.totalBorrowers} color="bg-indigo-500" />
          <StatCard label="Books Issued" value={stats.booksIssued} color="bg-amber-500" />
          <StatCard label="Overdue Books" value={stats.overdueBooks} color="bg-red-500" />
          <StatCard label="Pending Holds" value={stats.pendingHolds} color="bg-purple-500" />
          <StatCard label="Fines Collected" value={`₹${stats.totalFinesCollected}`} color="bg-emerald-600" />
          <StatCard label="Fines Pending" value={`₹${stats.pendingFines}`} color="bg-rose-500" />
        </div>
      )}

      {message && <div className="bg-brand-50 text-brand-700 text-sm px-4 py-2 rounded-lg">{message}</div>}

      <Section title="Add Clerk / Librarian Account">
        <form onSubmit={handleCreateStaff} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm text-slate-600">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value as Role)}
              className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 text-sm">
              <option value="CLERK">Checkout Clerk</option>
              <option value="LIBRARIAN">Librarian</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-600">Full Name</label>
            <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-sm text-slate-600">Email</label>
            <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-sm text-slate-600">Password</label>
            <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          </div>
          <div className="sm:col-span-2">
            <button className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg transition">
              Create Account
            </button>
          </div>
        </form>
      </Section>

      <Section title={`Staff (${staff.length})`}>
        {staff.length === 0 ? <Empty text="No staff accounts yet." /> : (
          <Table headers={["ID", "Name", "Email", "Role"]}>
            {staff.map((s) => (
              <tr key={s.id} className="border-t border-slate-100">
                <td className="py-2 px-3">{s.id}</td>
                <td className="py-2 px-3">{s.fullName}</td>
                <td className="py-2 px-3">{s.email}</td>
                <td className="py-2 px-3">{s.role}</td>
              </tr>
            ))}
          </Table>
        )}
      </Section>

      <Section title={`Borrowers (${borrowers.length})`}>
        {borrowers.length === 0 ? <Empty text="No borrowers yet." /> : (
          <Table headers={["ID", "Name", "Email", "Phone"]}>
            {borrowers.map((b) => (
              <tr key={b.id} className="border-t border-slate-100">
                <td className="py-2 px-3">{b.id}</td>
                <td className="py-2 px-3">{b.fullName}</td>
                <td className="py-2 px-3">{b.email}</td>
                <td className="py-2 px-3">{b.phone || "-"}</td>
              </tr>
            ))}
          </Table>
        )}
      </Section>
    </div>
  );
}
