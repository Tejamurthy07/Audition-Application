package in.teja.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import in.teja.email.EmailEvent;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SmtpEmailService implements EmailService {

    private final JavaMailSender mailSender;

    @Override
    public void sendEmail(EmailEvent event) {

        System.out.println("EVENT = " + event);
        System.out.println("TO = " + event.getRecipientEmail());
        System.out.println("SUBJECT = " + event.getSubject());

        if (event == null || event.getRecipientEmail() == null) {
            throw new RuntimeException("Recipient email is null");
        }

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(event.getRecipientEmail());
        message.setSubject(event.getSubject());
        message.setText(event.getBody());

        mailSender.send(message);
    }
}