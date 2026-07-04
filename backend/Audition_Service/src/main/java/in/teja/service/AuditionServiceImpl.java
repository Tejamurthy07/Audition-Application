package in.teja.service;

import in.teja.dto.AuditionRequestDTO;
import in.teja.dto.AuditionResponseDTO;
import in.teja.dto.DashboardStatsDTO;
import in.teja.events.AuditionClosedEvent;
import in.teja.events.AuditionCreatedEvent;
import in.teja.events.AuditionUpdatedEvent;
import in.teja.events.EventPublisher;
import in.teja.exception.ResourceNotFoundException;
import in.teja.mapper.AuditionMapper;
import in.teja.model.Audition;
import in.teja.model.AuditionStatus;
import in.teja.model.AuditionType;
import in.teja.repository.AuditionRepository;
import in.teja.security.SecurityUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;



import java.time.LocalDate;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuditionServiceImpl implements AuditionService {

    private final AuditionRepository repository;
    private final AuditionMapper mapper;
    private final EventPublisher eventPublisher;

    private Pageable pageable(Pageable pageable) {
        return PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "createdAt")
        );
    }

    // CREATE
    @Override
    public AuditionResponseDTO create(AuditionRequestDTO dto) {
    	
    	Long  userId = SecurityUtils.getCurrentUserId();
    	
    	
        Audition audition = mapper.toEntity(dto);
        
        audition.setStatus(AuditionStatus.OPEN);
        audition.setCurrentApplications(0);
        audition.setCastingDirectorId(userId);

        Audition saved = repository.save(audition);

        try {
            eventPublisher.publish(
                    "audition-events",
                    AuditionCreatedEvent.builder()
                            .auditionId(saved.getId())
                            .title(saved.getTitle())
                            .castingDirectorId(saved.getCastingDirectorId())
                            .createdAt(java.time.LocalDateTime.now())
                            .build()
            );
        } catch (Exception e) {
            log.error("Failed to publish audition created event", e);
        }

        return mapper.toDTO(saved);
    }

    // GET BY ID
    @Override
    public AuditionResponseDTO getById(Long id) {
        Audition audition = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Audition not found: " + id));

        return mapper.toDTO(audition);
    }

    // UPDATE
    @Override
    public AuditionResponseDTO update(Long id, AuditionRequestDTO dto) {
        Audition existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Audition not found: " + id));

        mapper.updateEntityFromDTO(dto, existing);

        Audition saved = repository.save(existing);

        eventPublisher.publish(
                "audition-events",

                AuditionUpdatedEvent.builder()
                        .auditionId(saved.getId())
                        .title(saved.getTitle())
                        .castingDirectorId(saved.getCastingDirectorId())
                        .updatedAt(java.time.LocalDateTime.now())
                        .build()
        );

        return mapper.toDTO(saved);
    }

    // DELETE
    @Override
    public void delete(Long id) {
        Audition audition = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Audition not found: " + id));

        repository.delete(audition);
    }

    // GET ALL (feed style)
    @Override
    public Page<AuditionResponseDTO> getAll(Pageable pageable) {
        return repository.findAll(pageable).map(mapper::toDTO);
    }

    // SEARCH
    @Override
    public Page<AuditionResponseDTO> search(String keyword, Pageable pageable) {
        return repository
                .findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
                        keyword, keyword, pageable
                )
                .map(mapper::toDTO);
    }

    // FILTER STATUS
    @Override
    public Page<AuditionResponseDTO> filterByStatus(AuditionStatus status, Pageable pageable) {
        return repository.findByStatus(status, pageable).map(mapper::toDTO);
    }

    // FILTER TYPE
    @Override
    public Page<AuditionResponseDTO> filterByType(AuditionType type, Pageable pageable) {
        return repository.findByType(type, pageable).map(mapper::toDTO);
    }

    // UPCOMING
    @Override
    public Page<AuditionResponseDTO> getUpcoming(Pageable pageable) {
        return repository.findByAuditionDateAfter(LocalDate.now(), pageable)
                .map(mapper::toDTO);
    }

    // MY AUDITIONS
    @Override
    public Page<AuditionResponseDTO> getMyAuditions(Long userId, Pageable pageable) {
        return repository.findByCastingDirectorId(userId, pageable)
                .map(mapper::toDTO);
    }

    @Override
    public DashboardStatsDTO getDashboardStats(Long userId) {

        Long total = repository.countByCastingDirectorId(userId);

        Long open = repository.countByCastingDirectorIdAndStatus(
                userId, AuditionStatus.OPEN
        );

        Long closed = repository.countByCastingDirectorIdAndStatus(
                userId, AuditionStatus.CLOSED
        );

        return DashboardStatsDTO.builder()
                .totalAuditions(total)
                .openAuditions(open)
                .closedAuditions(closed)
                .build();
    }
    
    
    @Override
    public AuditionResponseDTO closeAudition(Long id) {

        Audition audition = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Audition not found: " + id
                        )
                );

        audition.setStatus(AuditionStatus.CLOSED);

        Audition saved = repository.save(audition);

        eventPublisher.publish(
                "audition-events",

                AuditionClosedEvent.builder()
                        .auditionId(saved.getId())
                        .title(saved.getTitle())
                        .castingDirectorId(saved.getCastingDirectorId())
                        .closedAt(java.time.LocalDateTime.now())
                        .build()
        );

        return mapper.toDTO(saved);
    }
}