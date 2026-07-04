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
public class UserRegisteredEvent implements NotificationEvent {

	private Long userId;

    private String userEmail;

    private String fullName;

    private LocalDateTime registeredAt;
}