package com.rms.restaurant.controller.api;

import com.rms.restaurant.entity.User;
import com.rms.restaurant.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * New, additive REST endpoints used by the React frontend.
 * Does not modify AuthController/SecurityConfig in any way.
 */
@RestController
@RequestMapping("/api/auth")
public class ApiAuthController {

    private final UserService userService;

    public ApiAuthController(UserService userService) {
        this.userService = userService;
    }

    // Lets the React app know if the current session is authenticated,
    // and as whom - used on app boot / refresh.
    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {
            return ResponseEntity.status(401).body(Map.of("authenticated", false));
        }
        return ResponseEntity.ok(Map.of(
                "authenticated", true,
                "username", authentication.getName()
        ));
    }

    // JSON registration endpoint (existing /register form endpoint is untouched).
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        boolean success = userService.registerUser(user);
        if (!success) {
            return ResponseEntity.status(409)
                    .body(Map.of("message", "Username or Email already exists"));
        }
        return ResponseEntity.ok(Map.of("message", "Registered successfully"));
    }
}
