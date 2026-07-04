package in.teja.handlers;

import in.teja.email.EmailEvent;
import in.teja.email.EmailProducer;
import in.teja.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ApplicationEventHandler {

    private final NotificationService notificationService;
    private final EmailProducer emailProducer;

    public void handle(in.teja.events.ApplicationSubmittedEvent e) {

        notificationService.createNotification(
                e.getUserId(),
                "Application Submitted",
                "Your application is received",
                "APPLICATION"
        );

        emailProducer.send(EmailEvent.builder()
                .recipientEmail(e.getUserEmail())
                .subject("Application Submitted")
                .body("Your application has been received successfully.")
                .eventType("APPLICATION_SUBMITTED")
                .build());
    }

    public void handle(in.teja.events.ApplicationShortlistedEvent e) {

        notificationService.createNotification(
                e.getUserId(),
                "Congratulations 🎉",
                "You are shortlisted",
                "APPLICATION"
        );

        emailProducer.send(EmailEvent.builder()
                .recipientEmail(e.getUserEmail())
                .subject("Application Shortlisted")
                .body("Congratulations! Your application has been shortlisted")
                .eventType("APPLICATION_SHORTLISTED")
                .build());
    }

    public void handle(in.teja.events.ApplicationRejectedEvent e) {

        notificationService.createNotification(
                e.getUserId(),
                "Application Update",
                "Not selected this time",
                "APPLICATION"
        );

        emailProducer.send(EmailEvent.builder()
                .recipientEmail(e.getUserEmail())
                .subject("Application Status Update")
                .body("Thank you for applying. You were not selected this time.")
                .eventType("APPLICATION_REJECTED")
                .build());
    }
}