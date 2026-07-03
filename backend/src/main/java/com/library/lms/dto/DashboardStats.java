package com.library.lms.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStats {
    private long totalBooks;
    private long totalBorrowers;
    private long booksIssued;
    private long overdueBooks;
    private long pendingHolds;
    private BigDecimal totalFinesCollected;
    private BigDecimal pendingFines;
}
