package in.teja.events;

import lombok.RequiredArgsConstructor;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EventPublisher {

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public void publish(String topic, Object event) {

        kafkaTemplate.send(topic, event);

        System.out.println(
                "Event Published -> Topic: "
                        + topic
        );
    }
}