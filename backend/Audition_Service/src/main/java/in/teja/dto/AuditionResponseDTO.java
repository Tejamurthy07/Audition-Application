package in.teja.dto;

import java.time.LocalDateTime;

import in.teja.model.AuditionStatus;
import in.teja.model.AuditionType;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuditionResponseDTO {

    private Long id;

    /* Basic */
    private String title;
    private String description;
    private String location;

    /* Banner */
    private String bannerUrl;

    /* Dates */
    private LocalDateTime auditionDate;
    private LocalDateTime applicationDeadline;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    /* Audition Info */
    private AuditionType type;
    private AuditionStatus status;

    private String roleType;
    private String language;
    private String genderPreference;
    private String ageGroup;

    /* Capacity */
    private Integer maxParticipants;
    private Integer currentApplications;
    private Integer remainingSlots;

    /* Organizer */
    private String organizerName;
    private String contactEmail;

    /* Casting Director */
    private Long castingDirectorId;
    private String castingDirectorName;
    private String castingDirectorProfileImage;

    /* Analytics */
    private Boolean applicationOpen;
    private Boolean full;

}