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
public class ApplicationSubmittedEvent implements NotificationEvent {
	 private Long applicationId;

	    private Long auditionId;

	    private Long userId;
	    
	    private String userEmail;

	    private LocalDateTime appliedAt;
	
}