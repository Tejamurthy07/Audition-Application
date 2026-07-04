package in.teja.model;

import java.time.LocalDate;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tbl_auditions")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Audition extends BaseEntity {

    /* BASIC INFO */

    @Column(nullable = false, length = 200)
    private String title;

    @Column(length = 5000)
    private String description;

    @Column(length = 500)
    private String shortDescription;

    /* MEDIA */

    private String bannerUrl;

    private String thumbnailUrl;

    /* LOCATION */

    private String location;

    private String venue;

    private String city;

    private String state;

    private String country;

    /* AUDITION DETAILS */

    private LocalDate auditionDate;

    private LocalDate applicationDeadline;

    private Integer maxParticipants;

    @Builder.Default
    private Integer currentApplications = 0;

    /* ROLE REQUIREMENTS */

    private String roleName;

    private String roleType;

    private String ageGroup;

    private String genderPreference;

    private String language;

    private String skillsRequired;

    private String experienceRequired;

    private String heightRequirement;

    private String appearanceRequirement;

    /* PROJECT DETAILS */

    private String productionHouse;

    private String directorName;

    private String projectName;

    private String projectDescription;

    /* COMPENSATION */

    private Boolean paid;

    private Double compensationAmount;

    private String compensationDetails;

    /* CONTACT */

    private String organizerName;

    private String contactEmail;

    private String contactPhone;

    /* STATUS */

    @Enumerated(EnumType.STRING)
    private AuditionStatus status;

    @Enumerated(EnumType.STRING)
    private AuditionType type;

    /* OWNER */

    @Column(nullable = false)
    private Long castingDirectorId;

    /* ANALYTICS */

    @Builder.Default
    private Long views = 0L;

    @Builder.Default
    private Long saves = 0L;

    @Builder.Default
    private Long shares = 0L;

    /* FEATURE FLAGS */

    @Builder.Default
    private Boolean featured = false;

    @Builder.Default
    private Boolean verified = false;
}