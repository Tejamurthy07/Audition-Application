package in.teja.service;

import in.teja.entity.Notification;
import in.teja.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository repository;

    public Notification createNotification(
            Long userId,
            String title,
            String message,
            String type
    ) {

        if (userId == null) return null;

        Notification notification = Notification.builder()
                .userId(userId)
                .title(title)
                .message(message)
                .type(type)
                .readStatus(false)
                .build();

        return repository.save(notification);
    }
}