package in.teja.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserResponseDTO {

    private Long id;

    private String authUserId;

    private String fullName;

    private String email;

    private String phoneNumber;

    private String role;
    
    private String profileImageUrl;
}