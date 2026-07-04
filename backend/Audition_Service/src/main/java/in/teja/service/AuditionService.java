package in.teja.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import in.teja.dto.AuditionRequestDTO;
import in.teja.dto.AuditionResponseDTO;
import in.teja.dto.DashboardStatsDTO;
import in.teja.model.Audition;
import in.teja.model.AuditionStatus;
import in.teja.model.AuditionType;

public interface AuditionService {

    AuditionResponseDTO create(AuditionRequestDTO dto);

    AuditionResponseDTO getById(Long id);

    AuditionResponseDTO update(Long id, AuditionRequestDTO dto);

    void delete(Long id);

    Page<AuditionResponseDTO> getAll(Pageable pageable);

    Page<AuditionResponseDTO> search(String keyword, Pageable pageable);

    Page<AuditionResponseDTO> filterByStatus(AuditionStatus status, Pageable pageable);

    Page<AuditionResponseDTO> filterByType(AuditionType type, Pageable pageable);

    Page<AuditionResponseDTO> getUpcoming(Pageable pageable);

    Page<AuditionResponseDTO> getMyAuditions(Long userId, Pageable pageable);

    DashboardStatsDTO getDashboardStats(Long userId);

	AuditionResponseDTO closeAudition(Long id);
}