package in.teja.service;

import org.springframework.web.multipart.MultipartFile;

import in.teja.dto.MediaResponseDTO;

public interface MediaService {

    MediaResponseDTO upload(MultipartFile file);

    String delete(String publicId);
}