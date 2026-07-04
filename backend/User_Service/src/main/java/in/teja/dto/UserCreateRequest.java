package in.teja.dto;


import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserCreateRequest {

    private String authUserId;   // LINK WITH AUTH SERVICE

    private String email;

    private String fullName;

    private String phoneNumber;
}
