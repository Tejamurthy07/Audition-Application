package in.teja.mapper;

import org.mapstruct.*;
import in.teja.dto.*;
import in.teja.entity.User;

@Mapper(componentModel = "spring")
public interface UserMapper {

    // ================= RESPONSE =================
    UserResponseDTO toDTO(User user);

    // ================= CREATE (FROM AUTH SERVICE) =================
    User toEntity(UserCreateRequest request);

    // ================= UPDATE PROFILE =================
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void update(UserRequestDTO dto, @MappingTarget User user);
}