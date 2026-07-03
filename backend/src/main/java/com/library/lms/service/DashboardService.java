package com.library.lms.service;

import com.library.lms.dto.DashboardStats;
import com.library.lms.entity.HoldRequest;
import com.library.lms.entity.Role;
import com.library.lms.entity.Transaction;
import com.library.lms.repository.BookRepository;
import com.library.lms.repository.HoldRequestRepository;
import com.library.lms.repository.TransactionRepository;
import com.library.lms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;
    private final HoldRequestRepository holdRequestRepository;
    private final FineService fineService;

    public DashboardStats getStats() {
        return DashboardStats.builder()
                .totalBooks(bookRepository.count())
                .totalBorrowers(userRepository.findByRole(Role.BORROWER).size())
                .booksIssued(transactionRepository.countByStatus(Transaction.TransactionStatus.ISSUED))
                .overdueBooks(transactionRepository.findByStatusAndDueDateBefore(
                        Transaction.TransactionStatus.ISSUED, LocalDate.now()).size())
                .pendingHolds(holdRequestRepository.findByStatus(HoldRequest.HoldStatus.PENDING).size())
                .totalFinesCollected(fineService.getTotalCollected())
                .pendingFines(fineService.getTotalPending())
                .build();
    }
}
