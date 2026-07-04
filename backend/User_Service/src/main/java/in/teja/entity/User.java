package in.teja.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tbl_user")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User extends BaseEntity {
	
	private String authUserId;
	
    @Column(nullable = false)
    private String fullName;

    @Column(unique = true, nullable = false)
    private String email;

    private String phoneNumber;
    
    @Enumerated(EnumType.STRING)
    private Role role;
    
    @Column(length = 1000)
    private String profileImageUrl;
}