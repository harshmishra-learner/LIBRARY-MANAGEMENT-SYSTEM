import { FormEvent, useEffect, useState } from "react";
import api from "../api/axios";
import { Transaction, Fine, User } from "../types";
import { Section, Table, Badge, Empty } from "./BorrowerDashboard";

export default function ClerkDashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [unpaidFines, setUnpaidFines] = useState<Fine[]>([]);
  const [bookId, setBookId] = useState("");
  const [borrowerId, setBorrowerId] = useState("");
  const [message, setMessage] = useState("");

  async function loadData() {
    const [t, f] = await Promise.all([
      api.get<Transaction[]>("/checkout/all"),
      api.get<Fine[]>("/fines/unpaid"),
    ]);
    setTransactions(t.data.reverse());
    setUnpaidFines(f.data);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCheckout(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      await api.post("/checkout", { bookId: Number(bookId), borrowerId: Number(borrowerId) });
      setMessage("Book checked out successfully.");
      setBookId("");
      setBorrowerId("");
      loadData();
    } catch (err: any) {
      setMessage(err?.response?.data?.message || "Checkout failed.");
    }
  }

  async function handleCheckin(transactionId: number) {
    setMessage("");
    try {
      await api.post(`/checkout/${transactionId}/checkin`);
      setMessage("Book checked in successfully.");
      loadData();
    } catch (err: any) {
      setMessage(err?.response?.data?.message || "Check-in failed.");
    }
  }

  async function handleCollectFine(fineId: number) {
    await api.patch(`/fines/collect/${fineId}`);
    loadData();
  }

  const issuedTransactions = transactions.filter((t) => t.status !== "RETURNED");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">Clerk Desk</h1>

      {message && <div className="bg-brand-50 text-brand-700 text-sm px-4 py-2 rounded-lg">{message}</div>}

      <Section title="Checkout a Book">
        <form onSubmit={handleCheckout} className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="text-sm text-slate-600">Book ID</label>
            <input value={bookId} onChange={(e) => setBookId(e.target.value)} required
              className="mt-1 border border-slate-300 rounded-lg px-3 py-2 text-sm w-40" />
          </div>
          <div>
            <label className="text-sm text-slate-600">Borrower ID</label>
            <input value={borrowerId} onChange={(e) => setBorrowerId(e.target.value)} required
              className="mt-1 border border-slate-300 rounded-lg px-3 py-2 text-sm w-40" />
          </div>
          <button className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg transition">
            Checkout
          </button>
        </form>
        <p className="text-xs text-slate-400 mt-2">
          Tip: find Book IDs from the Catalog page, and Borrower IDs from the Admin &gt; Borrowers list.
        </p>
      </Section>

      <Section title="Currently Issued / Overdue Books">
        {issuedTransactions.length === 0 ? <Empty text="Nothing currently checked out." /> : (
          <Table headers={["Txn ID", "Book", "Borrower", "Due Date", "Status", "Action"]}>
            {issuedTransactions.map((t) => (
              <tr key={t.id} className="border-t border-slate-100">
                <td className="py-2 px-3">{t.id}</td>
                <td className="py-2 px-3">{t.book.title}</td>
                <td className="py-2 px-3">{t.borrower.fullName}</td>
                <td className="py-2 px-3">{t.dueDate}</td>
                <td className="py-2 px-3"><Badge status={t.status} /></td>
                <td className="py-2 px-3">
                  <button onClick={() => handleCheckin(t.id)}
                    className="text-brand-600 hover:underline text-sm">Check In</button>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Section>

      <Section title="Unpaid Fines">
        {unpaidFines.length === 0 ? <Empty text="No unpaid fines." /> : (
          <Table headers={["Borrower", "Book", "Amount", "Action"]}>
            {unpaidFines.map((f) => (
              <tr key={f.id} className="border-t border-slate-100">
                <td className="py-2 px-3">{f.borrower.fullName}</td>
                <td className="py-2 px-3">{f.transaction.book.title}</td>
                <td className="py-2 px-3">₹{f.amount}</td>
                <td className="py-2 px-3">
                  <button onClick={() => handleCollectFine(f.id)}
                    className="text-emerald-600 hover:underline text-sm">Mark Paid</button>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Section>
    </div>
  );
}
