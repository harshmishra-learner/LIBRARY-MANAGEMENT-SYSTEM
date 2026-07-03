package com.library.lms.scheduler;

import com.library.lms.entity.Transaction;
import com.library.lms.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

/**
 * Runs once every day at midnight and flips any ISSUED transaction whose
 * due date has passed into OVERDUE status. Actual fine amounts are computed
 * at check-in time (see FineService), this job is just for status/reporting.
 */
@Component
@RequiredArgsConstructor
public class FineScheduler {

    private final TransactionRepository transactionRepository;

    @Scheduled(cron = "0 0 0 * * *")
    public void markOverdueTransactions() {
        List<Transaction> issued = transactionRepository.findByStatus(Transaction.TransactionStatus.ISSUED);
        LocalDate today = LocalDate.now();
        for (Transaction t : issued) {
            if (t.getDueDate().isBefore(today)) {
                t.setStatus(Transaction.TransactionStatus.OVERDUE);
                transactionRepository.save(t);
            }
        }
    }
}
