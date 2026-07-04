package in.teja.handlers;

import in.teja.email.EmailEvent;
import in.teja.email.EmailProducer;
import in.teja.events.UserRegisteredEvent;
import in.teja.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class UserEventHandler {

    private final NotificationService notificationService;
    private final EmailProducer emailProducer;

    public void handle(UserRegisteredEvent e) {

        if (e == null) return;

        notificationService.createNotification(
                e.getUserId(),
                "Welcome " + e.getFullName(),
                "Account created successfully",
                "USER"
        );

        if (e.getUserEmail() != null) {

            emailProducer.send(
                    EmailEvent.builder()
                            .recipientEmail(e.getUserEmail())
                            .subject("Welcome to Audition Platform")
                            .body("Hello " + e.getFullName() + ", your account has been created successfully.")
                            .eventType("USER_REGISTERED")
                            .build()
            );
        }
    }
}