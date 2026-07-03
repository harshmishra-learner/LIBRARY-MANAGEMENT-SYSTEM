package com.library.lms.repository;

import com.library.lms.entity.Fine;
import com.library.lms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FineRepository extends JpaRepository<Fine, Long> {
    List<Fine> findByBorrower(User borrower);
    List<Fine> findByPaid(boolean paid);
}
