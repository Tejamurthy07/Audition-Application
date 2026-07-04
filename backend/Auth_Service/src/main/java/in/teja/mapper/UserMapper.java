package in.teja.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import in.teja.dto.RegisterRequest;
import in.teja.model.AuthUser;
//import in.teja.model.User;

@Mapper(componentModel = "spring" )
public interface UserMapper {
	
	@Mapping(target="id",ignore=true)
	@Mapping(target="password",ignore=true)
	@Mapping(target="role",ignore=true)
	AuthUser toEntity(RegisterRequest request);
}
