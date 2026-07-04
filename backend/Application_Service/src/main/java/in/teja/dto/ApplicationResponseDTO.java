package in.teja.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ApplicationResponseDTO {

    private Long id;

    private Long userId;

    private Long auditionId;

    private String status;

    private String coverLetter;

    private String videoUrl;
}