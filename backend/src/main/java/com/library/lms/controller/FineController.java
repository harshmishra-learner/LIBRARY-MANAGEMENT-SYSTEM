package com.library.lms.controller;

import com.library.lms.entity.Fine;
import com.library.lms.entity.User;
import com.library.lms.service.FineService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fines")
@RequiredArgsConstructor
public class FineController {

    private final FineService fineService;

    @GetMapping("/my-fines")
    public ResponseEntity<List<Fine>> myFines(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(fineService.getBorrowerFines(user));
    }

    @GetMapping("/unpaid")
    public ResponseEntity<List<Fine>> unpaid() {
        return ResponseEntity.ok(fineService.getUnpaidFines());
    }

    @PatchMapping("/collect/{id}")
    public ResponseEntity<Fine> collect(@PathVariable Long id) {
        return ResponseEntity.ok(fineService.collectFine(id));
    }
}
