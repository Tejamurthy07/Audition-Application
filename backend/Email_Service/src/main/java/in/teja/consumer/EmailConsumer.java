package in.teja.consumer;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import in.teja.email.EmailEvent;
import in.teja.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
@RequiredArgsConstructor
public class EmailConsumer {
	
	private final EmailService emailService;
	
	@KafkaListener(
	        topics = "email-topic",
	        groupId = "email-group"
	)
	public void consume(EmailEvent event) {

	    log.info("================================");
	    log.info("EMAIL EVENT RECEIVED");
	    log.info("TO      : {}", event.getRecipientEmail());
	    log.info("SUBJECT : {}", event.getSubject());
	    log.info("TYPE    : {}", event.getEventType());
	    log.info("================================");

	    emailService.sendEmail(event);
	}

}
