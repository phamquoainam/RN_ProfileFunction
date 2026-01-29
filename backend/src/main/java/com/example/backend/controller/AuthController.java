package com.example.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.backend.dto.request.ForgotPasswordRequest;
import com.example.backend.dto.request.LoginRequest;
import com.example.backend.dto.request.RegisterRequest;
import com.example.backend.dto.request.ResetPasswordRequest;
import com.example.backend.dto.request.VerifyOtpRequest;
import com.example.backend.dto.response.ApiResponse;
import com.example.backend.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // 1. Đăng ký
    @PostMapping("/register")
    public ApiResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(
                request.getUsername(),
                request.getPassword(),
                request.getEmail());
    }

    // 2. Xác thực OTP
    @PostMapping("/verify-otp")
    public ApiResponse verifyOtp(@Valid @RequestBody VerifyOtpRequest request) {
        return authService.verifyAccount(
                request.getEmail(),
                request.getOtp());
    }

    // 3. Đăng nhập
    @PostMapping("/login")
    public ApiResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(
                request.getUsername(),
                request.getPassword());
    }

    // 4. Quên mật khẩu
    @PostMapping("/forgot-password")
    public ApiResponse forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        return authService.forgotPassword(request.getEmail());
    }

    // 5. Reset mật khẩu
    @PostMapping("/reset-password")
    public ApiResponse resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        return authService.resetPassword(
                request.getEmail(),
                request.getOtp(),
                request.getNewPassword());
    }
}
