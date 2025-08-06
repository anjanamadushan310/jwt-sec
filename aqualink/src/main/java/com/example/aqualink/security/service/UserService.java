package com.example.aqualink.security.service;

import com.example.aqualink.security.dto.LoginRequest;
import com.example.aqualink.security.dto.LoginResponse;
import com.example.aqualink.entity.User;
import com.example.aqualink.security.repo.UserRepository;
import com.example.aqualink.security.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.aqualink.entity.Role;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public LoginResponse authenticate(LoginRequest loginRequest) {
        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> {
                    System.out.println("User not found: " + loginRequest.getEmail());
                    return new RuntimeException("User not found");
                });

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            System.out.println("Password mismatch for: " + loginRequest.getEmail());
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRoles());

        System.out.println("Generated token for: " + user.getEmail());

        return new LoginResponse(token, user.getRoles(), user.getNicNumber());
    }


    public User findByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }


}



