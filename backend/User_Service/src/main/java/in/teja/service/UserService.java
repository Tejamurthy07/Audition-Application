package in.teja.service;

import in.teja.dto.UserCreateRequest;
import in.teja.dto.UserRequestDTO;
import in.teja.dto.UserResponseDTO;
import in.teja.entity.Role;

import org.jspecify.annotations.Nullable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserService {

    UserResponseDTO createUser(UserCreateRequest request);

    UserResponseDTO getMyProfile(Long userId);

    UserResponseDTO updateMyProfile(Long userId, UserRequestDTO dto);

    UserResponseDTO getById(Long id);

    void deleteUser(Long id);

    Page<UserResponseDTO> getByRole(String role, Pageable pageable);

    UserResponseDTO getByEmail(String email);

    UserResponseDTO createUserInternal(String email, String role);

    Page<UserResponseDTO> getAllUsers(Pageable pageable);

    UserResponseDTO updateRole(Long id, Role role);
}