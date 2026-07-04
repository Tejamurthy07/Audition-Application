package in.teja.controller;

import in.teja.dto.ApplicationRequestDTO;
import in.teja.dto.ApplicationResponseDTO;
import in.teja.model.ApplicationStatus;
import in.teja.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    // APPLY (TALENT)
    @PreAuthorize("hasRole('TALENT')")
    @PostMapping
    public ResponseEntity<ApplicationResponseDTO> apply(
            @Valid @RequestBody ApplicationRequestDTO dto
    ) {
        return new ResponseEntity<>(
                applicationService.apply(dto),
                HttpStatus.CREATED
        );
    }

    // MY APPLICATIONS
    @PreAuthorize("hasRole('TALENT')")
    @GetMapping("/my")
    public ResponseEntity<Page<ApplicationResponseDTO>> getMyApplications(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
    	Pageable pageable = PageRequest.of(page, size,Sort.by("createdAt").descending());
    	System.out.println("Application me");
        return ResponseEntity.ok(
                applicationService.getMyApplications(pageable)
        );
    }

    // BY AUDITION
    @PreAuthorize("hasAnyRole('ADMIN','CASTING_DIRECTOR')")
    @GetMapping("/audition/{auditionId}")
    public ResponseEntity<Page<ApplicationResponseDTO>> getByAudition(
            @PathVariable Long auditionId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
    	
    	Pageable pageable = PageRequest.of(page, size,Sort.by("createdAt").descending());
        return ResponseEntity.ok(
                applicationService.getApplicationsByAudition(auditionId, pageable)
        );
    }

    // UPDATE STATUS (REST IMPROVED)
    @PreAuthorize("hasAnyRole('ADMIN','CASTING_DIRECTOR')")
    @PutMapping("/{applicationId}/status/{status}")
    public ResponseEntity<ApplicationResponseDTO> updateStatus(
            @PathVariable Long applicationId,
            @PathVariable ApplicationStatus status
    ) {
        return ResponseEntity.ok(
                applicationService.updateStatus(applicationId, status)
        );
    }
}