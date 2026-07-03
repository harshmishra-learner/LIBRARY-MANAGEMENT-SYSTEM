package com.library.lms.service;

import com.library.lms.entity.*;
import com.library.lms.repository.BookRepository;
import com.library.lms.repository.HoldRequestRepository;
import com.library.lms.repository.TransactionRepository;
import com.library.lms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CheckoutService {

    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    private final HoldRequestRepository holdRequestRepository;
    private final FineService fineService;

    @Value("${lms.loan.period-days}")
    private int loanPeriodDays;

    @Transactional
    public Transaction checkout(Long bookId, Long borrowerId, Long clerkId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new IllegalArgumentException("Book not found"));
        User borrower = userRepository.findById(borrowerId)
                .orElseThrow(() -> new IllegalArgumentException("Borrower not found"));
        User clerk = clerkId != null ? userRepository.findById(clerkId).orElse(null) : null;

        if (book.getAvailableCopies() <= 0) {
            throw new IllegalStateException("No available copies for this book. Consider placing a hold.");
        }

        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);

        Transaction transaction = Transaction.builder()
                .book(book)
                .borrower(borrower)
                .processedBy(clerk)
                .checkoutDate(LocalDate.now())
                .dueDate(LocalDate.now().plusDays(loanPeriodDays))
                .status(Transaction.TransactionStatus.ISSUED)
                .build();

        return transactionRepository.save(transaction);
    }

    @Transactional
    public Transaction checkin(Long transactionId) {
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found"));

        if (transaction.getStatus() == Transaction.TransactionStatus.RETURNED) {
            throw new IllegalStateException("Book already returned");
        }

        transaction.setReturnDate(LocalDate.now());
        transaction.setStatus(Transaction.TransactionStatus.RETURNED);
        transactionRepository.save(transaction);

        // Calculate fine if overdue
        fineService.calculateFineIfOverdue(transaction);

        // Free up a copy
        Book book = transaction.getBook();
        book.setAvailableCopies(book.getAvailableCopies() + 1);
        bookRepository.save(book);

        // If someone has a pending hold on this book, mark the oldest one READY
        List<HoldRequest> pendingHolds = holdRequestRepository.findByBookAndStatus(book, HoldRequest.HoldStatus.PENDING);
        if (!pendingHolds.isEmpty()) {
            HoldRequest oldest = pendingHolds.get(0);
            oldest.setStatus(HoldRequest.HoldStatus.READY);
            holdRequestRepository.save(oldest);
        }

        return transaction;
    }

    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    public List<Transaction> getBorrowerHistory(User borrower) {
        return transactionRepository.findByBorrower(borrower);
    }

    public List<Transaction> getOverdueTransactions() {
        return transactionRepository.findByStatusAndDueDateBefore(
                Transaction.TransactionStatus.ISSUED, LocalDate.now());
    }
}
