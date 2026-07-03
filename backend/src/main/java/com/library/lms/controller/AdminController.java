package com.library.lms.controller;

import com.library.lms.dto.RegisterRequest;
import com.library.lms.entity.Role;
import com.library.lms.entity.User;
import com.library.lms.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;

    @PostMapping("/staff")
    public ResponseEntity<User> createStaff(@Valid @RequestBody RegisterRequest request,
                                             @RequestParam Role role) {
        if (role == Role.BORROWER) {
            throw new IllegalArgumentException("Use /api/auth/register for borrower sign-up");
        }
        return ResponseEntity.ok(userService.createStaffOrBorrower(request, role));
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getByRole(@RequestParam Role role) {
        return ResponseEntity.ok(userService.getByRole(role));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
}
