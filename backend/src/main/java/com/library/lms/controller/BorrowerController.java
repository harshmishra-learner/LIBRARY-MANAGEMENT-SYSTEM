package com.library.lms.controller;

import com.library.lms.dto.RegisterRequest;
import com.library.lms.entity.Role;
import com.library.lms.entity.User;
import com.library.lms.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/borrowers")
@RequiredArgsConstructor
public class BorrowerController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<User> me(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(user);
    }

    @GetMapping
    public ResponseEntity<List<User>> getAllBorrowers() {
        return ResponseEntity.ok(userService.getAllBorrowers());
    }

    // Clerk desk registration for a walk-in borrower without self sign-up
    @PostMapping
    public ResponseEntity<User> registerBorrower(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(userService.createStaffOrBorrower(request, Role.BORROWER));
    }
}
