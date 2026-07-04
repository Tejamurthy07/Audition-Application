package in.teja.mapper;

import in.teja.dto.AuditionRequestDTO;
import in.teja.dto.AuditionResponseDTO;
import in.teja.model.Audition;

import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface AuditionMapper {

    // DTO → Entity (for create/update)
    Audition toEntity(AuditionRequestDTO dto);

    // Entity → DTO (for response)
    AuditionResponseDTO toDTO(Audition entity);

    // Update existing entity (important for PUT API)
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntityFromDTO(AuditionRequestDTO dto, @MappingTarget Audition entity);
}