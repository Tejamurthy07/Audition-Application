package in.teja.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import in.teja.dto.ApplicationRequestDTO;
import in.teja.dto.ApplicationResponseDTO;
import in.teja.model.ApplicationStatus;

public interface ApplicationService {

    ApplicationResponseDTO apply(ApplicationRequestDTO dto);

    ApplicationResponseDTO updateStatus(Long applicationId, ApplicationStatus status);

   // Page<ApplicationResponseDTO> getMyApplications(Long userId, Pageable pageable);

    Page<ApplicationResponseDTO> getApplicationsByAudition(Long auditionId, Pageable pageable);

	Page<ApplicationResponseDTO> getMyApplications(Pageable pageable);
}