package in.teja.events;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuditionClosedEvent {

    private Long auditionId;

    private String title;
    
    private Long castingDirectorId;

    private LocalDateTime closedAt;
}