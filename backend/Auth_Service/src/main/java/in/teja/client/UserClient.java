package in.teja.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

import in.teja.dto.UserCreateRequest;
import in.teja.dto.UserResponseDTO;

@FeignClient(name = "user-service", url = "http://localhost:9094")
public interface UserClient {

    @PostMapping("/api/users/internal/create")
    UserResponseDTO createUser(
    		
    		@RequestBody UserCreateRequest request);
}