package in.teja.email;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailProducer {

    private final KafkaTemplate<String, EmailEvent> kafkaTemplate;

    private static final String TOPIC = "email-topic";

    public void send(EmailEvent event) {

        if (event == null) {
            log.error("EmailEvent is null");
            return;
        }

        log.info("Publishing Email Event");
        log.info("TO      : {}", event.getRecipientEmail());
        log.info("SUBJECT : {}", event.getSubject());
        log.info("TYPE    : {}", event.getEventType());

        try {
            kafkaTemplate.send(TOPIC, event);
        } catch (Exception e) {
            log.error("Failed to send email event", e);
        }
    }
}