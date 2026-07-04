package in.teja.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserRequestDTO {

    private String fullName;

    private String phoneNumber;
    
    private String profileImageUrl;
}