package in.teja.controller;

import in.teja.dto.UserCreateRequest;
import in.teja.dto.UserRequestDTO;
import in.teja.dto.UserResponseDTO;
import in.teja.entity.Role;
import in.teja.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService service;

    // ================= INTERNAL (USED BY AUTH SERVICE) =================

    @PostMapping("/internal/create")
    public ResponseEntity<UserResponseDTO> createUser(
            @RequestBody UserCreateRequest request
    ) {
        return ResponseEntity.ok(service.createUser(request));
    }

    @GetMapping("/internal/email")
    public ResponseEntity<UserResponseDTO> getByEmail(
            @RequestParam String email
    ) {
        return ResponseEntity.ok(service.getByEmail(email));
    }

    // ================= PROFILE =================

    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<UserResponseDTO> getMyProfile(
            @RequestHeader("X-User-Id") Long userId
    ) {
        return ResponseEntity.ok(service.getMyProfile(userId));
    }

    @PutMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<UserResponseDTO> updateMyProfile(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody UserRequestDTO dto
    ) {
        return ResponseEntity.ok(service.updateMyProfile(userId, dto));
    }

    // ================= ADMIN =================

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserResponseDTO> getById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(service.getById(id));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteUser(
            @PathVariable Long id
    ) {
        service.deleteUser(id);
        return ResponseEntity.ok("User deleted successfully");
    }

    @GetMapping("/role/{role}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<UserResponseDTO>> getByRole(
            @PathVariable String role,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("createdAt").descending()
        );

        return ResponseEntity.ok(service.getByRole(role, pageable));
    }
    
    
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<UserResponseDTO>> getAllUsers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("createdAt").descending()
        );

        return ResponseEntity.ok(service.getAllUsers(pageable));
    }
    
    @PatchMapping("/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserResponseDTO> updateRole(
            @PathVariable Long id,
            @RequestParam Role role
    ) {
        return ResponseEntity.ok(service.updateRole(id, role));
    }
}