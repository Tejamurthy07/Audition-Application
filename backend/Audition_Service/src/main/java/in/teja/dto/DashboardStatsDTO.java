package in.teja.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardStatsDTO {

    /* Auditions */
    private Long totalAuditions;
    private Long openAuditions;
    private Long closedAuditions;
    private Long activeAuditions;
    private Long upcomingAuditions;

    /* Applications */
    private Long totalApplications;
    private Long pendingApplications;
    private Long shortlistedApplications;
    private Long approvedApplications;
    private Long rejectedApplications;

    /* Performance */
    private Long totalViews;
    private Long totalBookmarks;

}