package com.example.aqualink.security.dto;

import com.example.aqualink.entity.Role;

import java.util.Set;

// Login Response
public class LoginResponse {
    private String token;
    private Set<Role> roles;
    private String nicNumber;

    public LoginResponse(String token, Set<Role> roles, String nicNumber) {
        this.token = token;
        this.roles = roles;
        this.nicNumber = nicNumber;
    }

    // Getters and setters
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public Set<Role> getRoles() { return roles; }
    public void setRoles(Set<Role> roles) { this.roles = roles; }

    public String getNicNumber() { return nicNumber; }
    public void setNicNumber(String nicNumber) { this.nicNumber = nicNumber; }
}