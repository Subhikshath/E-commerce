package com.example.ecommerce.service;

import com.example.ecommerce.config.JwtUtil;
import com.example.ecommerce.dto.LoginRequest;
import com.example.ecommerce.dto.RegisterRequest;
import com.example.ecommerce.entity.User;
import com.example.ecommerce.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    private final JwtUtil jwtUtil;

    public UserService(UserRepository userRepository, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
    }

    public void register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }
        User u = new User();
        u.setName(req.getName());
        u.setEmail(req.getEmail());
        u.setPassword(encoder.encode(req.getPassword()));
        userRepository.save(u);
    }

    public Map<String, Object> login(LoginRequest req) {
        User u = userRepository.findByEmail(req.getEmail()).orElseThrow();
        if (!encoder.matches(req.getPassword(), u.getPassword())) throw new RuntimeException("Bad credentials");
        String token = jwtUtil.generateToken(u.getEmail());
        return Map.of("token", token, "user", Map.of("id", u.getId(), "name", u.getName(), "email", u.getEmail(), "role", u.getRole()));
    }
}


