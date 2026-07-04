package in.teja.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MediaResponseDTO {

    private Long id;

    private String fileName;

    private String url;

    private String publicId;

    private String fileType;

    private Long fileSize;
}