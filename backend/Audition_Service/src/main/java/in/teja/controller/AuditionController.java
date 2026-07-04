package in.teja.controller;

import in.teja.dto.AuditionRequestDTO;
import in.teja.dto.AuditionResponseDTO;
import in.teja.dto.DashboardStatsDTO;
import in.teja.model.AuditionStatus;
import in.teja.model.AuditionType;
import in.teja.security.CustomUserDetails;
import in.teja.service.AuditionService;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auditions")
@RequiredArgsConstructor
public class AuditionController {

    private final AuditionService service;

    // -----------------------------
    // CREATE
    // -----------------------------
    @PostMapping
    public AuditionResponseDTO create(@RequestBody AuditionRequestDTO dto) {
        return service.create(dto);
    }

    // -----------------------------
    // GET BY ID
    // -----------------------------
    @GetMapping("/{id}")
    public AuditionResponseDTO getById(@PathVariable Long id) {
        return service.getById(id);
    }

    // -----------------------------
    // UPDATE
    // -----------------------------
    @PutMapping("/{id}")
    public AuditionResponseDTO update(
            @PathVariable Long id,
            @RequestBody AuditionRequestDTO dto
    ) {
        return service.update(id, dto);
    }

    // -----------------------------
    // DELETE
    // -----------------------------
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
    
    // CLOSE
    @PutMapping("/{id}/close")
    public ResponseEntity<AuditionResponseDTO> closeAudition(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(service.closeAudition(id));
    }

    // -----------------------------
    // GET ALL (INFINITE SCROLL READY)
    // -----------------------------
    @GetMapping
    public Page<AuditionResponseDTO> getAll(Pageable pageable) {
        return service.getAll(pageable);
    }

    // -----------------------------
    // SEARCH
    // -----------------------------
    @GetMapping("/search")
    public Page<AuditionResponseDTO> search(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0" ) int page ,
            @RequestParam(defaultValue = "10") int size
    ) {
    	
    	Pageable pageable = PageRequest.of(page, 
				size,
				Sort.by("createdAt").descending());
        return service.search(keyword, pageable);
    }

    // -----------------------------
    // FILTER BY STATUS
    // -----------------------------
    @GetMapping("/status/{status}")
    public Page<AuditionResponseDTO> filterByStatus(
            @PathVariable AuditionStatus status,
            @RequestParam(defaultValue = "0" ) int page ,
            @RequestParam(defaultValue = "10") int size
    ) {
    	
    	Pageable pageable = PageRequest.of(page, 
				size,
				Sort.by("createdAt").descending());
    	
        return service.filterByStatus(status, pageable);
    }

    // -----------------------------
    // FILTER BY TYPE
    // -----------------------------
    @GetMapping("/type/{type}")
    public Page<AuditionResponseDTO> filterByType(
            @PathVariable AuditionType type,
            @RequestParam(defaultValue = "0" ) int page ,
            @RequestParam(defaultValue = "10") int size
    ) {
    	
    	Pageable pageable = PageRequest.of(page, 
    										size,
    										Sort.by("createdAt").descending());
        return service.filterByType(type, pageable);
    }

    // -----------------------------
    // UPCOMING AUDITIONS
    // -----------------------------
    @GetMapping("/upcoming")
    public Page<AuditionResponseDTO> getUpcoming(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("createdAt").descending()
        );

        return service.getUpcoming(pageable);
    }

    // -----------------------------
    // MY AUDITIONS (FIXED)
    // -----------------------------
    @GetMapping("/my")
    public Page<AuditionResponseDTO> getMyAuditions(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("createdAt").descending()
        );

        CustomUserDetails userDetails =
                (CustomUserDetails) authentication.getPrincipal();

        Long userId = userDetails.getUserId();
        System.out.println(authentication.getAuthorities());

        return service.getMyAuditions(userId, pageable);
    }

    // -----------------------------
    // DASHBOARD STATS (FIXED)
    // -----------------------------
    @GetMapping("/dashboard/stats")
    public DashboardStatsDTO getDashboardStats(Authentication authentication) {
    	CustomUserDetails userDetails =
                (CustomUserDetails) authentication.getPrincipal();

        Long userId = userDetails.getUserId();
        return service.getDashboardStats(userId);
    }
}