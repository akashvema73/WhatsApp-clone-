package com.WhatsApp.WhatsApp_clone.Service;

import com.WhatsApp.WhatsApp_clone.Entity.User;
import com.WhatsApp.WhatsApp_clone.Repository.UserRepository;
import com.WhatsApp.WhatsApp_clone.dto.AuthResponse;
import com.WhatsApp.WhatsApp_clone.dto.LoginRequest;
import com.WhatsApp.WhatsApp_clone.dto.RegisterRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthResponse register(RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        userRepository.save(user);

        return new AuthResponse("Registration successful");
    }

    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        boolean isPasswordValid = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if (!isPasswordValid) {
            throw new RuntimeException("Invalid password");
        }

        return new AuthResponse("Login successful");
    }
}
