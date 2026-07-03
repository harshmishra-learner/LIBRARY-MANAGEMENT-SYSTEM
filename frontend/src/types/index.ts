export type Role = "BORROWER" | "CLERK" | "LIBRARIAN" | "ADMIN";

export interface User {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  userId: number;
  fullName: string;
  email: string;
  role: Role;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  genre?: string;
  isbn?: string;
  publisher?: string;
  publicationYear?: number;
  totalCopies: number;
  availableCopies: number;
  coverImageUrl?: string;
  description?: string;
}

export interface Transaction {
  id: number;
  book: Book;
  borrower: User;
  processedBy?: User;
  checkoutDate: string;
  dueDate: string;
  returnDate?: string;
  status: "ISSUED" | "RETURNED" | "OVERDUE";
}

export interface HoldRequest {
  id: number;
  book: Book;
  borrower: User;
  requestDate: string;
  status: "PENDING" | "READY" | "FULFILLED" | "CANCELLED";
}

export interface Fine {
  id: number;
  transaction: Transaction;
  borrower: User;
  amount: number;
  paid: boolean;
  paidDate?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalBooks: number;
  totalBorrowers: number;
  booksIssued: number;
  overdueBooks: number;
  pendingHolds: number;
  totalFinesCollected: number;
  pendingFines: number;
}
