package in.teja.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import in.teja.model.AuthUser;


public interface AuthUserRepository extends JpaRepository<AuthUser, Long> {
	Optional<AuthUser> findByEmail(String email);
	boolean existsByEmail(String email);
}
