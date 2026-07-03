package com.library.lms.repository;

import com.library.lms.entity.Book;
import com.library.lms.entity.HoldRequest;
import com.library.lms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HoldRequestRepository extends JpaRepository<HoldRequest, Long> {
    List<HoldRequest> findByBorrower(User borrower);
    List<HoldRequest> findByBookAndStatus(Book book, HoldRequest.HoldStatus status);
    List<HoldRequest> findByStatus(HoldRequest.HoldStatus status);
}
