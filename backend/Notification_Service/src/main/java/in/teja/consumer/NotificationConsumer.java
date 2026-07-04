package in.teja.consumer;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import in.teja.events.*;
import in.teja.events.EventDispatcher;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class NotificationConsumer {

    private final EventDispatcher dispatcher;

    // ---------------- USER EVENTS ----------------
    @KafkaListener(
        topics = "user-events",
        groupId = "notification-group",
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void user(UserRegisteredEvent event) {
        dispatcher.dispatch(event);
    }

    // ---------------- APPLICATION EVENTS ----------------
    @KafkaListener(
        topics = "application-events",
        groupId = "notification-group",
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void application(ApplicationSubmittedEvent event) {
        dispatcher.dispatch(event);
    }

    // ---------------- AUDITION EVENTS ----------------
    @KafkaListener(
        topics = "audition-events",
        groupId = "notification-group",
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void audition(AuditionCreatedEvent event) {
        dispatcher.dispatch(event);
    }

    @KafkaListener(
        topics = "audition-events",
        groupId = "notification-group",
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void auditionUpdate(AuditionUpdatedEvent event) {
        dispatcher.dispatch(event);
    }

    @KafkaListener(
        topics = "audition-events",
        groupId = "notification-group",
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void auditionClose(AuditionClosedEvent event) {
        dispatcher.dispatch(event);
    }
}


