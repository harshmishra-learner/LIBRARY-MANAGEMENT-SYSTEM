package com.library.lms.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "hold_requests")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HoldRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    @ManyToOne
    @JoinColumn(name = "borrower_id", nullable = false)
    private User borrower;

    @Builder.Default
    private LocalDateTime requestDate = LocalDateTime.now();

    @Builder.Default
    @Enumerated(EnumType.STRING)
    private HoldStatus status = HoldStatus.PENDING;

    public enum HoldStatus {
        PENDING, READY, FULFILLED, CANCELLED
    }
}
