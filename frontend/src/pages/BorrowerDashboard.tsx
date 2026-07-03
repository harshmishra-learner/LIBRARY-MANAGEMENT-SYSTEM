import { useEffect, useState } from "react";
import api from "../api/axios";
import { Transaction, HoldRequest, Fine } from "../types";

export default function BorrowerDashboard() {
  const [history, setHistory] = useState<Transaction[]>([]);
  const [holds, setHolds] = useState<HoldRequest[]>([]);
  const [fines, setFines] = useState<Fine[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [h, hd, f] = await Promise.all([
        api.get<Transaction[]>("/checkout/my-history"),
        api.get<HoldRequest[]>("/holds/my-holds"),
        api.get<Fine[]>("/fines/my-fines"),
      ]);
      setHistory(h.data);
      setHolds(hd.data);
      setFines(f.data);
      setLoading(false);
    }
    load();
  }, []);

  const currentlyIssued = history.filter((t) => t.status !== "RETURNED");
  const unpaidFines = fines.filter((f) => !f.paid);

  if (loading) return <p className="p-8 text-slate-500">Loading your dashboard...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">My Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Books Currently Issued" value={currentlyIssued.length} color="bg-brand-600" />
        <StatCard label="Active Holds" value={holds.filter(h => h.status === "PENDING" || h.status === "READY").length} color="bg-amber-500" />
        <StatCard label="Unpaid Fines" value={`₹${unpaidFines.reduce((s, f) => s + Number(f.amount), 0)}`} color="bg-red-500" />
      </div>

      <Section title="Currently Issued Books">
        {currentlyIssued.length === 0 ? <Empty text="No books currently issued." /> : (
          <Table headers={["Book", "Checkout Date", "Due Date", "Status"]}>
            {currentlyIssued.map((t) => (
              <tr key={t.id} className="border-t border-slate-100">
                <td className="py-2 px-3">{t.book.title}</td>
                <td className="py-2 px-3">{t.checkoutDate}</td>
                <td className="py-2 px-3">{t.dueDate}</td>
                <td className="py-2 px-3">
                  <Badge status={t.status} />
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Section>

      <Section title="My Hold Requests">
        {holds.length === 0 ? <Empty text="No hold requests yet." /> : (
          <Table headers={["Book", "Requested On", "Status"]}>
            {holds.map((h) => (
              <tr key={h.id} className="border-t border-slate-100">
                <td className="py-2 px-3">{h.book.title}</td>
                <td className="py-2 px-3">{new Date(h.requestDate).toLocaleDateString()}</td>
                <td className="py-2 px-3"><Badge status={h.status} /></td>
              </tr>
            ))}
          </Table>
        )}
      </Section>

      <Section title="Fines">
        {fines.length === 0 ? <Empty text="No fines on your account." /> : (
          <Table headers={["Book", "Amount", "Status"]}>
            {fines.map((f) => (
              <tr key={f.id} className="border-t border-slate-100">
                <td className="py-2 px-3">{f.transaction.book.title}</td>
                <td className="py-2 px-3">₹{f.amount}</td>
                <td className="py-2 px-3">
                  <span className={f.paid ? "text-emerald-600" : "text-red-500"}>
                    {f.paid ? "Paid" : "Unpaid"}
                  </span>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Section>
    </div>
  );
}

export function StatCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <div className={`w-10 h-10 rounded-lg ${color} mb-3`} />
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <h2 className="font-semibold text-slate-800 mb-3">{title}</h2>
      {children}
    </div>
  );
}

export function Empty({ text }: { text: string }) {
  return <p className="text-sm text-slate-400 py-4">{text}</p>;
}

export function Table({ headers, children }: { headers: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="text-slate-500 border-b border-slate-200">
            {headers.map((h) => (
              <th key={h} className="py-2 px-3 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Badge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    ISSUED: "bg-blue-100 text-blue-700",
    RETURNED: "bg-emerald-100 text-emerald-700",
    OVERDUE: "bg-red-100 text-red-700",
    PENDING: "bg-amber-100 text-amber-700",
    READY: "bg-emerald-100 text-emerald-700",
    FULFILLED: "bg-slate-100 text-slate-700",
    CANCELLED: "bg-slate-100 text-slate-500",
  };
  return (
    <span className={`text-xs px-2 py-1 rounded-full font-medium ${colors[status] || "bg-slate-100"}`}>
      {status}
    </span>
  );
}
