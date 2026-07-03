package com.library.lms.config;

import com.library.lms.entity.Role;
import com.library.lms.entity.User;
import com.library.lms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Seeds a default ADMIN account on first run so you have a way to log in
 * and create Librarian/Clerk accounts from the Admin Panel.
 *
 * Default login -> email: mishra30harsh@gmail.com | password: mishra_3029
 * CHANGE THIS PASSWORD after first login in a real deployment.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("mishra30harsh@gmail.com")) {
            User admin = User.builder()
                    .fullName("System Administrator")
                    .email("mishra30harsh@gmail.com")
                    .password(passwordEncoder.encode("mishra_3029"))
                    .role(Role.ADMIN)
                    .build();
            userRepository.save(admin);
            System.out.println(">>> Default admin created: mishra30harsh@gmail.com / mishra_3029");
        }
    }
}
