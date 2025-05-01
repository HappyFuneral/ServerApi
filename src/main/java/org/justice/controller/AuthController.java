package org.justice.controller;

import org.justice.jwt.JwtUtil;
import org.justice.model.Group;
import org.justice.model.User;
import org.justice.repository.GroupRepository;
import org.justice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.Map;

// AuthController
@RestController
@RequestMapping("/api/auth")
public class AuthController {
  /*  @Autowired
    private UserRepository userRepo;
    @Autowired private GroupRepository groupRepo;
    @Autowired private PasswordEncoder encoder;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        user.setPassword(encoder.encode(user.getPassword()));
        Group userRole = groupRepo.findByName("USER").orElseGet(() -> groupRepo.save(new Group("USER")));
        user.getGroups().add(userRole);
        userRepo.save(user);
        return ResponseEntity.ok("User registered");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User login) {
        User user = userRepo.findByUsername(login.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (!encoder.matches(login.getPassword(), user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
        return ResponseEntity.ok(Map.of("token", jwtUtil.generateToken(user.getUsername())));
    }
    */
}
