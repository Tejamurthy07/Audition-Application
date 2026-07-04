package in.teja.service;

import in.teja.dto.*;
import in.teja.entity.User;

import in.teja.exception.UserAlreadyExistsException;
import in.teja.exception.UserNotFoundException;
import in.teja.mapper.UserMapper;
import in.teja.entity.Role;
import in.teja.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository repository;
    private final UserMapper mapper;

    // ================= CREATE USER (FROM AUTH SERVICE) =================

    @Override
    public UserResponseDTO createUser(UserCreateRequest request) {

        if (repository.findByEmail(request.getEmail()).isPresent()) {
            throw new UserAlreadyExistsException("Email already exists: " + request.getEmail());
        }

        User user = mapper.toEntity(request);

        // 🔥 ROLE IS SYSTEM ASSIGNED (NOT FROM REQUEST)
        user.setRole(in.teja.entity.Role.TALENT);

        User saved = repository.save(user);

        return mapper.toDTO(saved);
    }

    // ================= PROFILE =================

    @Override
    public UserResponseDTO getMyProfile(Long userId) {

        User user = repository.findById(userId)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found with id: " + userId));

        return mapper.toDTO(user);
    }

    @Override
    public UserResponseDTO updateMyProfile(Long userId, UserRequestDTO dto) {

        User user = repository.findById(userId)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found with id: " + userId));

        mapper.update(dto, user);

        return mapper.toDTO(repository.save(user));
    }

    // ================= GET BY ID =================

    @Override
    public UserResponseDTO getById(Long id) {

        User user = repository.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found with id: " + id));

        return mapper.toDTO(user);
    }

    // ================= DELETE =================

    @Override
    public void deleteUser(Long id) {

        if (!repository.existsById(id)) {
            throw new UserNotFoundException("User not found with id: " + id);
        }

        repository.deleteById(id);
    }

    // ================= GET BY ROLE =================

    @Override
    public Page<UserResponseDTO> getByRole(String role, Pageable pageable) {

    	Role roleEnum = Role.valueOf(role.toUpperCase());
        return repository.findByRole(roleEnum, pageable)
                .map(mapper::toDTO);
    }

    // ================= GET BY EMAIL =================

    @Override
    public UserResponseDTO getByEmail(String email) {

        User user = repository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException("User not found with email: " + email));

        return mapper.toDTO(user);
    }

    // ================= INTERNAL =================

    @Override
    public UserResponseDTO createUserInternal(String email, String role) {

        // ⚠️ OPTIONAL: You can ignore role OR still control it internally
        User user = new User();
        user.setEmail(email);
        user.setRole(in.teja.entity.Role.TALENT); // system controlled

        return mapper.toDTO(repository.save(user));
    }

	@Override
	public Page<UserResponseDTO> getAllUsers(Pageable pageable) {
		 return repository
		            .findAll(pageable)
		            .map(mapper::toDTO);
	}

	@Override
	public UserResponseDTO updateRole(Long id, Role role) {
		 User user = repository.findById(id)
		            .orElseThrow(() ->
		                    new UserNotFoundException("User not found"));

		    user.setRole(role);

		    User savedUser = repository.save(user);

		    return mapper.toDTO(savedUser);
	}
}