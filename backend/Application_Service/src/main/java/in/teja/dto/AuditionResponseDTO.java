package in.teja.dto;

import java.time.LocalDateTime;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Data
public class AuditionResponseDTO {

    private Long id;

    private String title;

    private String description;

    private String location;

    private LocalDateTime auditionDate;

    private LocalDateTime applicationDeadline;

    private Integer maxParticipants;

    private Integer currentApplications;

    private String status;

    private String type;

    private String organizerName;

    private String contactEmail;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}