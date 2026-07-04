package in.teja.handlers;

import in.teja.events.AuditionClosedEvent;
import in.teja.events.AuditionCreatedEvent;
import in.teja.events.AuditionUpdatedEvent;
import in.teja.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AuditionEventHandler {

    private final NotificationService notificationService;

    public void handle(AuditionCreatedEvent e) {

        notificationService.createNotification(
                e.getCastingDirectorId(),
                "New Audition: " + e.getTitle(),
                "Audition is now live",
                "AUDITION"
        );
    }

    public void handle(AuditionUpdatedEvent e) {

        notificationService.createNotification(
                e.getCastingDirectorId(),
                "Audition Updated",
                e.getTitle() + " updated",
                "AUDITION"
        );
    }

    public void handle(AuditionClosedEvent e) {

        notificationService.createNotification(
                e.getCastingDirectorId(),
                "Audition Closed",
                e.getTitle() + " closed",
                "AUDITION"
        );
    }
}