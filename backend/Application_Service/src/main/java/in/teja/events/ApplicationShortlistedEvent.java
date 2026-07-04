package in.teja.events;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationShortlistedEvent {

    private Long applicationId;

    private Long auditionId;

    private Long userId;
    
    private String userEmail;
    

    private LocalDateTime shortlistedAt;
}