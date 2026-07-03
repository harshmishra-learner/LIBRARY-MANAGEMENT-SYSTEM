import { Book } from "../types";

export default function BookCard({
  book,
  actionLabel,
  onAction,
}: {
  book: Book;
  actionLabel?: string;
  onAction?: (book: Book) => void;
}) {
  const isAvailable = book.availableCopies > 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition flex flex-col">
      <div className="h-40 bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center">
        {book.coverImageUrl ? (
          <img src={book.coverImageUrl} alt={book.title} className="h-full w-full object-cover" />
        ) : (
          <span className="text-4xl">📖</span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-slate-800 line-clamp-1">{book.title}</h3>
        <p className="text-sm text-slate-500">{book.author}</p>
        {book.genre && (
          <span className="mt-2 inline-block w-fit text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">
            {book.genre}
          </span>
        )}
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className={isAvailable ? "text-emerald-600" : "text-red-500"}>
            {isAvailable ? `${book.availableCopies} available` : "Not available"}
          </span>
        </div>
        {actionLabel && onAction && (
          <button
            onClick={() => onAction(book)}
            className="mt-3 bg-brand-600 hover:bg-brand-700 text-white text-sm py-2 rounded-lg transition"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
