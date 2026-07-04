package in.teja.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import in.teja.dto.AuditionResponseDTO;

@FeignClient(name = "audition-service")
public interface AuditionClient {
	
	@GetMapping("/api/auditions/{id}")
	AuditionResponseDTO getAudition(@PathVariable Long id);

}
