package in.teja.config;

import org.springframework.context.annotation.Configuration;

import in.teja.events.ApplicationRejectedEvent;
import in.teja.events.ApplicationShortlistedEvent;
import in.teja.events.ApplicationSubmittedEvent;
import in.teja.events.AuditionClosedEvent;
import in.teja.events.AuditionCreatedEvent;
import in.teja.events.AuditionUpdatedEvent;
import in.teja.events.EventDispatcher;
import in.teja.events.UserRegisteredEvent;
import in.teja.handlers.ApplicationEventHandler;
import in.teja.handlers.AuditionEventHandler;
import in.teja.handlers.UserEventHandler;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor

public class HandlerRegistry {

    private final EventDispatcher dispatcher;

    private final UserEventHandler userHandler;
    private final ApplicationEventHandler applicationHandler;
    private final AuditionEventHandler auditionHandler;

    @PostConstruct
    public void init() {

        dispatcher.register(UserRegisteredEvent.class, userHandler::handle);

        dispatcher.register(ApplicationSubmittedEvent.class, applicationHandler::handle);
        dispatcher.register(ApplicationShortlistedEvent.class, applicationHandler::handle);
        dispatcher.register(ApplicationRejectedEvent.class, applicationHandler::handle);

        dispatcher.register(AuditionCreatedEvent.class, auditionHandler::handle);
        dispatcher.register(AuditionUpdatedEvent.class, auditionHandler::handle);
        dispatcher.register(AuditionClosedEvent.class, auditionHandler::handle);

        System.out.println("✅ Event handlers registered successfully");
    }
}
