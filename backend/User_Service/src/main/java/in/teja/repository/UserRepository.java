package in.teja.repository;

import in.teja.entity.Role;
import in.teja.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByAuthUserId(String authUserId);

    Page<User> findByRole(Role role, Pageable pageable);
}