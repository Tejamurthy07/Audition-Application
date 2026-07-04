package in.teja.service;

import in.teja.email.EmailEvent;

public interface EmailService {
	
	void sendEmail(EmailEvent event);
}
