package com.library.lms.controller;

import com.library.lms.entity.HoldRequest;
import com.library.lms.entity.User;
import com.library.lms.service.HoldRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/holds")
@RequiredArgsConstructor
public class HoldRequestController {

    private final HoldRequestService holdRequestService;

    @PostMapping
    public ResponseEntity<HoldRequest> placeHold(@RequestBody Map<String, Long> body,
                                                  @AuthenticationPrincipal User user) {
        Long bookId = body.get("bookId");
        return ResponseEntity.ok(holdRequestService.placeHold(bookId, user.getId()));
    }

    @GetMapping("/my-holds")
    public ResponseEntity<List<HoldRequest>> myHolds(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(holdRequestService.getBorrowerHolds(user));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<HoldRequest>> pending() {
        return ResponseEntity.ok(holdRequestService.getAllPendingHolds());
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<HoldRequest> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(holdRequestService.cancelHold(id));
    }
}
