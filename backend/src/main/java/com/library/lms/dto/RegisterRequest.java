package com.library.lms.dto;

import com.library.lms.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank
    private String fullName;

    @NotBlank @Email
    private String email;

    @NotBlank
    private String password;

    private String phone;
    private String address;

    // Only ADMIN can create CLERK/LIBRARIAN/ADMIN accounts via the admin endpoint.
    // Public registration always creates a BORROWER.
    private Role role;
}
