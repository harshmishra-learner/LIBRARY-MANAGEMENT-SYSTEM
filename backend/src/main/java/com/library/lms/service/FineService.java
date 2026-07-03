package com.library.lms.service;

import com.library.lms.entity.Fine;
import com.library.lms.entity.Transaction;
import com.library.lms.entity.User;
import com.library.lms.repository.FineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FineService {

    private final FineRepository fineRepository;

    @Value("${lms.fine.per-day}")
    private double finePerDay;

    public void calculateFineIfOverdue(Transaction transaction) {
        LocalDate returnDate = transaction.getReturnDate() != null ? transaction.getReturnDate() : LocalDate.now();
        long daysLate = ChronoUnit.DAYS.between(transaction.getDueDate(), returnDate);

        if (daysLate > 0) {
            BigDecimal amount = BigDecimal.valueOf(daysLate * finePerDay);
            Fine fine = Fine.builder()
                    .transaction(transaction)
                    .borrower(transaction.getBorrower())
                    .amount(amount)
                    .paid(false)
                    .build();
            fineRepository.save(fine);
        }
    }

    public List<Fine> getBorrowerFines(User borrower) {
        return fineRepository.findByBorrower(borrower);
    }

    public List<Fine> getUnpaidFines() {
        return fineRepository.findByPaid(false);
    }

    public Fine collectFine(Long fineId) {
        Fine fine = fineRepository.findById(fineId)
                .orElseThrow(() -> new IllegalArgumentException("Fine not found"));
        fine.setPaid(true);
        fine.setPaidDate(java.time.LocalDateTime.now());
        return fineRepository.save(fine);
    }

    public BigDecimal getTotalCollected() {
        return fineRepository.findByPaid(true).stream()
                .map(Fine::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public BigDecimal getTotalPending() {
        return fineRepository.findByPaid(false).stream()
                .map(Fine::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
