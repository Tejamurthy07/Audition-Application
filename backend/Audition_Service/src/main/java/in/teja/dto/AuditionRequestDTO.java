package in.teja.dto;




import java.time.LocalDate;
import java.time.LocalDateTime;

import in.teja.model.AuditionType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AuditionRequestDTO {

    @NotBlank(message = "Title is required")
    private String title;

    @Size(max = 5000)
    private String description;

    private String shortDescription;

    private String bannerUrl;

    private String thumbnailUrl;

    private String location;

    private String venue;

    private String city;

    private String state;

    private String country;

    @NotNull(message = "Audition date is required")
    private LocalDate auditionDate;

    @NotNull(message = "Application deadline is required")
    private LocalDate applicationDeadline;

    @Min(1)
    private Integer maxParticipants;

    @NotNull
    private AuditionType type;

    /* ROLE DETAILS */

    private String roleName;

    private String roleType;

    private String ageGroup;

    private String genderPreference;

    private String language;

    private String skillsRequired;

    private String experienceRequired;

    private String heightRequirement;

    private String appearanceRequirement;

    /* PROJECT */

    private String projectName;

    private String productionHouse;

    private String directorName;

    private String projectDescription;

    /* PAYMENT */

    private Boolean paid;

    private Double compensationAmount;

    private String compensationDetails;

    /* CONTACT */

    private String organizerName;

    @Email
    private String contactEmail;

    private String contactPhone;
}