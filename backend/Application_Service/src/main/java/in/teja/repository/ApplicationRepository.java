package in.teja.repository;

import java.util.List;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import in.teja.model.Application;
import in.teja.model.ApplicationStatus;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
	Optional<Application> findByUserIdAndAuditionId(Long userId,Long auditionId);
	
	Page<Application> findByUserId(Long userId,Pageable pageable);
	
	//Page<Application> findByAuditionId(Long auditionId);
	
	Page<Application> findByAuditionId(Long auditionId, Pageable pageable);
	
	List<Application> findByStatus(ApplicationStatus status);
}
