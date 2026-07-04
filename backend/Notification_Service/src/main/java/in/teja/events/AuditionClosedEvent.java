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
public class AuditionClosedEvent implements NotificationEvent {
	private Long auditionId;

    private String title;

    private LocalDateTime closedAt;
	
    private Long castingDirectorId;
}
