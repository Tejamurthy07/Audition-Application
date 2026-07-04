package in.teja.service;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import in.teja.client.UserClient;
import in.teja.dto.AuthResponse;
import in.teja.dto.RegisterRequest;
import in.teja.dto.UserCreateRequest;
import in.teja.dto.UserResponseDTO;
import in.teja.events.EventPublisher;
import in.teja.events.UserRegisteredEvent;
import in.teja.mapper.UserMapper;
import in.teja.model.AuthUser;
import in.teja.model.Role;
import in.teja.repository.AuthUserRepository;

import in.teja.security.JwtUtil;

@Service
public class AuthService {

    @Autowired
    private AuthUserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private UserClient userClient;
    
    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserMapper userMapper;
    
    @Autowired
    private EventPublisher eventPublisher;

    public String register(RegisterRequest request) {

        String email = request.getEmail().trim();

        if (userRepository.findByEmail(email).isPresent()) {
            throw new RuntimeException("Email already registered");
        }

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Password mismatch");
        }

        AuthUser authUser = new AuthUser();
        authUser.setEmail(email);
        authUser.setPassword(passwordEncoder.encode(request.getPassword()));
        authUser.setRole(Role.TALENT);

        AuthUser savedUser = userRepository.save(authUser);

        UserCreateRequest userReq = new UserCreateRequest();
        userReq.setAuthUserId(savedUser.getId().toString());
        userReq.setEmail(savedUser.getEmail());
        userReq.setFullName(request.getFullName());
        userReq.setPhoneNumber(request.getPhoneNumber());

        try {
            UserResponseDTO user=userClient.createUser(userReq);
            
            eventPublisher.publish(
                    "user-events",

                    UserRegisteredEvent.builder()
                            .userId(user.getId())
                            .email(user.getEmail())
                            .fullName(user.getFullName())
                            .registeredAt(LocalDateTime.now())
                            .build()
            );
        } catch (Exception e) {

            e.printStackTrace();   // IMPORTANT

            userRepository.delete(savedUser);

            throw new RuntimeException(
                    "User creation failed : " + e.getMessage()
            );
        }
        return "User registered successfully";
    }

    public AuthResponse login(String email, String password) {

        AuthUser user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(user);
        
        return new AuthResponse(token, user.getRole().name(),user.getId());
    }
}