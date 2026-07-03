package com.library.lms.service;

import com.library.lms.entity.Book;
import com.library.lms.entity.HoldRequest;
import com.library.lms.entity.User;
import com.library.lms.repository.BookRepository;
import com.library.lms.repository.HoldRequestRepository;
import com.library.lms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HoldRequestService {

    private final HoldRequestRepository holdRequestRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public HoldRequest placeHold(Long bookId, Long borrowerId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new IllegalArgumentException("Book not found"));
        User borrower = userRepository.findById(borrowerId)
                .orElseThrow(() -> new IllegalArgumentException("Borrower not found"));

        if (book.getAvailableCopies() > 0) {
            throw new IllegalStateException("Book is currently available — no need to place a hold, just check it out.");
        }

        HoldRequest hold = HoldRequest.builder()
                .book(book)
                .borrower(borrower)
                .status(HoldRequest.HoldStatus.PENDING)
                .build();

        return holdRequestRepository.save(hold);
    }

    public List<HoldRequest> getBorrowerHolds(User borrower) {
        return holdRequestRepository.findByBorrower(borrower);
    }

    public List<HoldRequest> getAllPendingHolds() {
        return holdRequestRepository.findByStatus(HoldRequest.HoldStatus.PENDING);
    }

    public HoldRequest cancelHold(Long holdId) {
        HoldRequest hold = holdRequestRepository.findById(holdId)
                .orElseThrow(() -> new IllegalArgumentException("Hold request not found"));
        hold.setStatus(HoldRequest.HoldStatus.CANCELLED);
        return holdRequestRepository.save(hold);
    }
}
