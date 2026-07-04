package in.teja.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort.Order;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.util.Streamable;
import org.springframework.stereotype.Repository;

import in.teja.model.Audition;
import in.teja.model.AuditionStatus;
import in.teja.model.AuditionType;

@Repository
public interface AuditionRepository extends JpaRepository<Audition, Long> {

    // BASIC FILTERS
    Page<Audition> findByStatus(AuditionStatus status, Pageable pageable);

    Page<Audition> findByType(AuditionType type, Pageable pageable);

    Page<Audition> findByCastingDirectorId(Long castingDirectorId, Pageable pageable);

    Page<Audition> findByTitleContainingIgnoreCase(String keyword, Pageable pageable);

    Page<Audition> findByLocationContainingIgnoreCase(String location, Pageable pageable);

    Page<Audition> findByApplicationDeadlineAfter(LocalDate date, Pageable pageable);

    Page<Audition> findByAuditionDateAfter(LocalDate date, Pageable pageable);

    Page<Audition> findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
            String title,
            String description,
            Pageable pageable
    );

    // DASHBOARD
    Long countByCastingDirectorId(Long castingDirectorId);

    Long countByCastingDirectorIdAndStatus(Long castingDirectorId, AuditionStatus status);

    List<Audition> findTop5ByCastingDirectorIdOrderByCreatedAtDesc(Long castingDirectorId);
}