package com.library.lms.repository;

import com.library.lms.entity.Transaction;
import com.library.lms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByBorrower(User borrower);
    List<Transaction> findByStatus(Transaction.TransactionStatus status);
    List<Transaction> findByStatusAndDueDateBefore(Transaction.TransactionStatus status, LocalDate date);
    long countByStatus(Transaction.TransactionStatus status);
}
