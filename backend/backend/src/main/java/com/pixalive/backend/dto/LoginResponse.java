package com.pixalive.backend.dto;

public class LoginResponse {
    private String message;
    private String accessToken;
    private String refreshToken;
    private Long id;
    private String username;
    private String email;

    public LoginResponse(String message, String accessToken, String refreshToken,
                         Long id, String username, String email) {
        this.message = message;
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.id = id;
        this.username = username;
        this.email = email;
    }

    // Getters
    public String getMessage() { return message; }
    public String getAccessToken() { return accessToken; }
    public String getRefreshToken() { return refreshToken; }
    public Long getId() { return id; }
    public String getUsername() { return username; }
    public String getEmail() { return email; }
}
