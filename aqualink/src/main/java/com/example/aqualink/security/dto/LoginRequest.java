package com.example.aqualink.security.dto;

import com.example.aqualink.entity.Role;

import java.util.Set;

// Login Request
public class LoginRequest {
    private String email;
    private String password;

    // Constructors, getters, setters
    public LoginRequest() {}

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}


