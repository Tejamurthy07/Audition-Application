package in.teja.service;



import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import in.teja.dto.ApplicationRequestDTO;
import in.teja.dto.ApplicationResponseDTO;
import in.teja.events.ApplicationRejectedEvent;
import in.teja.events.ApplicationShortlistedEvent;
import in.teja.events.ApplicationSubmittedEvent;
import in.teja.events.EventPublisher;
import in.teja.exception.DuplicateApplicationException;
import in.teja.exception.ResourceNotFoundException;
import in.teja.mapper.ApplicationMapper;
import in.teja.model.Application;
import in.teja.model.ApplicationStatus;
import in.teja.repository.ApplicationRepository;
import in.teja.security.CustomUserDetails;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository repository;
    private final ApplicationMapper mapper;
    private final EventPublisher eventPublisher;

    // -------------------------
    // CURRENT USER
    // -------------------------
    private Long getCurrentUserId() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        
        CustomUserDetails userDetails = (CustomUserDetails)authentication.getPrincipal();
        
        Long userId=userDetails.getUserId();
        
        return userId;
    }

    // -------------------------
    // APPLY
    // -------------------------
    @Override
    public ApplicationResponseDTO apply(ApplicationRequestDTO dto) {

        Long userId = getCurrentUserId();

        repository.findByUserIdAndAuditionId(userId, dto.getAuditionId())
                .ifPresent(app -> {
                    throw new DuplicateApplicationException("Already applied for this audition");
                });

        Application application = mapper.toEntity(dto);
        application.setUserId(userId);
        application.setStatus(ApplicationStatus.APPLIED);

        Application saved = repository.save(application);

        eventPublisher.publish(
                "application-events",

                ApplicationSubmittedEvent.builder()
                        .applicationId(saved.getId())
                        .auditionId(saved.getAuditionId())
                        .userId(saved.getUserId())
                        .userEmail(saved.getEmail())
                        .appliedAt(java.time.LocalDateTime.now())
                        .build()
        );

        return mapper.toDTO(saved);
    }

    // -------------------------
    // MY APPLICATIONS (PAGINATED)
    // -------------------------
    @Override
    public Page<ApplicationResponseDTO> getMyApplications(Pageable pageable) {

        Long userId = getCurrentUserId();

        return repository.findByUserId(userId, pageable)
                .map(mapper::toDTO);
    }

    // -------------------------
    // AUDITION APPLICATIONS (PAGINATED)
    // -------------------------
    @Override
    public Page<ApplicationResponseDTO> getApplicationsByAudition(
            Long auditionId,
            Pageable pageable
    ) {
        return repository.findByAuditionId(auditionId, pageable)
                .map(mapper::toDTO);
    }

    // -------------------------
    // UPDATE STATUS
    // -------------------------
    @Override
    public ApplicationResponseDTO updateStatus(
            Long applicationId,
            ApplicationStatus status
    ) {

        Application application = repository.findById(applicationId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Application not found: " + applicationId
                        )
                );

        application.setStatus(status);

        Application saved = repository.save(application);

        if (status == ApplicationStatus.SHORTLISTED) {

            eventPublisher.publish(
                    "application-events",

                    ApplicationShortlistedEvent.builder()
                            .applicationId(saved.getId())
                            .auditionId(saved.getAuditionId())
                            .userId(saved.getUserId())
                            .userEmail(saved.getEmail())
                            .shortlistedAt(java.time.LocalDateTime.now())
                            .build()
            );
        }

        if (status == ApplicationStatus.REJECTED) {

            eventPublisher.publish(
                    "application-events",

                    ApplicationRejectedEvent.builder()
                            .applicationId(saved.getId())
                            .auditionId(saved.getAuditionId())
                            .userId(saved.getUserId())
                            .userEmail(saved.getEmail())
                            .rejectedAt(java.time.LocalDateTime.now())
                            .build()
            );
        }

        return mapper.toDTO(saved);
    }
	
}