package in.teja.mapper;

import java.util.List;

import org.mapstruct.Mapper;


import in.teja.dto.ApplicationRequestDTO;
import in.teja.dto.ApplicationResponseDTO;
import in.teja.model.Application;


@Mapper(componentModel="spring")
public interface ApplicationMapper {
	
	Application toEntity(ApplicationRequestDTO dto);
	
	ApplicationResponseDTO toDTO(Application entity);
	
	List<ApplicationResponseDTO> toDTOList(List<Application> list);

	

}
