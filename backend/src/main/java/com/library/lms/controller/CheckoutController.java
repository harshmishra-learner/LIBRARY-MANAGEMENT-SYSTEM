package com.library.lms.controller;

import com.library.lms.entity.Transaction;
import com.library.lms.entity.User;
import com.library.lms.service.CheckoutService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/checkout")
@RequiredArgsConstructor
public class CheckoutController {

    private final CheckoutService checkoutService;

    @PostMapping
    public ResponseEntity<Transaction> checkout(@RequestBody Map<String, Long> body,
                                                 @AuthenticationPrincipal User clerk) {
        Long bookId = body.get("bookId");
        Long borrowerId = body.get("borrowerId");
        return ResponseEntity.ok(checkoutService.checkout(bookId, borrowerId, clerk.getId()));
    }

    @PostMapping("/{transactionId}/checkin")
    public ResponseEntity<Transaction> checkin(@PathVariable Long transactionId) {
        return ResponseEntity.ok(checkoutService.checkin(transactionId));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Transaction>> getAll() {
        return ResponseEntity.ok(checkoutService.getAllTransactions());
    }

    @GetMapping("/overdue")
    public ResponseEntity<List<Transaction>> getOverdue() {
        return ResponseEntity.ok(checkoutService.getOverdueTransactions());
    }

    @GetMapping("/my-history")
    public ResponseEntity<List<Transaction>> myHistory(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(checkoutService.getBorrowerHistory(user));
    }
}
