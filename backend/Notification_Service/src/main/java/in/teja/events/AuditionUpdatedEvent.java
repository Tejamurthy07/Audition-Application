package in.teja.events;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuditionUpdatedEvent implements NotificationEvent {
	private Long auditionId;

    private String title;
    
    private Long castingDirectorId;

    private LocalDateTime updatedAt;
}
