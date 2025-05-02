package org.justice.controller;

import org.justice.jwt.JwtUtil;
import org.justice.model.Role;
import org.justice.model.User;
import org.justice.repository.RoleRepository;
import org.justice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

// AuthController
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    private UserRepository userRepo;
    @Autowired private RoleRepository groupRepo;
    @Autowired private PasswordEncoder encoder;
    @Autowired private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        boolean isExistUser = userRepo.findByUsername(user.getUsername()).isPresent();

        if (isExistUser) {
            return ResponseEntity.ok("User is exist");
        }
        user.setPassword(encoder.encode(user.getPassword()));

        // Szerepkör beállítása
        Role userRole = groupRepo.findByName("USER")
                .orElseGet(() -> groupRepo.save(new Role("USER")));
        user.getRoles().add(userRole);

        // Felhasználó mentése
        User savedUser = userRepo.save(user);

        // Token generálás
        String token = jwtUtil.generateToken(savedUser.getUsername());

        // Token visszaadása válaszként
        Map<String, String> response = new HashMap<>();
        response.put("accessToken", token);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User login) {
        User user = userRepo.findByUsername(login.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (!encoder.matches(login.getPassword(), user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
        return ResponseEntity.ok(Map.of("accessToken", jwtUtil.generateToken(user.getUsername())));
    }
    @GetMapping("/validateToken")
    public ResponseEntity<?> validateToken(@RequestHeader("Authorization") String token) {
        try {
            // A tokenből eltávolítjuk az esetleges "Bearer " előtagot
            if (token.startsWith("Bearer ")) {
                token = token.substring(7);
            }

            if (jwtUtil.validateToken(token)) {
                String username = jwtUtil.getUsernameFromToken(token);
                return ResponseEntity.ok(Map.of("valid", true, "username", username));
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("valid", false, "error", "Invalid token"));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("valid", false, "error", "Invalid or expired token"));
        }
    }

}
