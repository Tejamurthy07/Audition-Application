package in.teja.dto;

import jakarta.persistence.Column;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ApplicationRequestDTO {

	@NotNull
	private Long auditionId;
	
	private String coverLetter;
	

	private String videoUrl;
	
}
