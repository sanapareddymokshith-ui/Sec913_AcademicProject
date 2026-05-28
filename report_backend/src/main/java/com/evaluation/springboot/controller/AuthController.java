package com.evaluation.springboot.controller;

import com.evaluation.springboot.entity.AppUser;
import com.evaluation.springboot.repository.AppUserRepository;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final Set<String> ALLOWED_ROLES = Set.of("ADMIN", "MANAGER", "USER");
    private static final Set<String> ALLOWED_DEPARTMENTS = Set.of("OPERATIONS", "FINANCE", "IT", "HR", "REPORTING");
    private static final Set<String> ALLOWED_ACCESS_LEVELS = Set.of("STANDARD", "ELEVATED", "AUDITOR");

    private final AppUserRepository userRepository;

    @Value("${app.auth.demo-username}")
    private String demoUsername;

    @Value("${app.auth.demo-password}")
    private String demoPassword;

    @Value("${app.auth.demo-token}")
    private String demoToken;

    public AuthController(AppUserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        return userRepository.findByUsername(username)
                .filter(user -> user.getPassword().equals(password))
                .map(this::authResponse)
                .orElseGet(() -> demoLogin(username, password));
    }

    @PostMapping("/signup")
    public Map<String, Object> signup(@RequestBody Map<String, String> request) {
        String username = clean(request.get("username"));
        String password = clean(request.get("password"));
        String fullName = clean(request.get("fullName"));
        String email = clean(request.get("email"));
        String role = normalizeChoice(request.get("role"), "USER");
        String department = normalizeChoice(request.get("department"), "REPORTING");
        String accessLevel = normalizeChoice(request.get("accessLevel"), "STANDARD");

        if (isBlank(username) || isBlank(password) || isBlank(fullName) || isBlank(email)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "username, password, fullName and email are required.");
        }
        if (userRepository.existsByUsername(username) || demoUsername.equalsIgnoreCase(username)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Username already exists.");
        }
        if (!ALLOWED_ROLES.contains(role) || !ALLOWED_DEPARTMENTS.contains(department) || !ALLOWED_ACCESS_LEVELS.contains(accessLevel)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid role, department or access level.");
        }

        AppUser user = userRepository.save(new AppUser(username, password, fullName, email, role, department, accessLevel));
        return authResponse(user);
    }

    private Map<String, Object> demoLogin(String username, String password) {
        if (demoUsername.equals(username) && demoPassword.equals(password)) {
            return Map.of(
                    "access_token", demoToken,
                    "user_name", demoUsername,
                    "full_name", "System Administrator",
                    "email", "admin@enterprise.local",
                    "role", "ADMIN",
                    "department", "IT",
                    "access_level", "ELEVATED"
            );
        }
        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid username or password.");
    }

    private Map<String, Object> authResponse(AppUser user) {
        return Map.of(
                "access_token", "user-token-" + user.getId() + "-" + UUID.randomUUID(),
                "user_name", user.getUsername(),
                "full_name", user.getFullName(),
                "email", user.getEmail(),
                "role", user.getRole(),
                "department", user.getDepartment(),
                "access_level", user.getAccessLevel()
        );
    }

    private String normalizeChoice(String value, String fallback) {
        return isBlank(value) ? fallback : value.trim().toUpperCase(Locale.ROOT);
    }

    private String clean(String value) {
        return value == null ? null : value.trim();
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
