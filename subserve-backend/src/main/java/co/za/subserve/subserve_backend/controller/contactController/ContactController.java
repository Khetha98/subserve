package co.za.subserve.subserve_backend.controller.contactController;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/contact")
@CrossOrigin(origins = "*")
public class ContactController {

    @Autowired
    private JavaMailSender mailSender;

    @PostMapping("/send")
    public ResponseEntity<String> sendContactMessage(@RequestBody Map<String, String> request) {
        String fullName = request.get("fullName");
        String contactInfo = request.get("contactInfo");
        String serviceCategory = request.get("serviceCategory");
        String messageContent = request.get("message");

        SimpleMailMessage mail = new SimpleMailMessage();

        // Now both match your Gmail admin account securely!
        mail.setFrom("subserve.co.za@gmail.com");
        mail.setTo("subserve.co.za@gmail.com");

        if (contactInfo != null && contactInfo.contains("@")) {
            mail.setReplyTo(contactInfo);
        }

        mail.setSubject("New Inquiry: " + serviceCategory + " - " + fullName);
        mail.setText("You have received a new inquiry from your website contact form:\n\n" +
                "Name: " + fullName + "\n" +
                "Contact Info: " + contactInfo + "\n" +
                "Category: " + serviceCategory + "\n\n" +
                "Message:\n" + messageContent);

        mailSender.send(mail);

        return ResponseEntity.ok("Inquiry sent successfully to Subserve Digital!");
    }
}