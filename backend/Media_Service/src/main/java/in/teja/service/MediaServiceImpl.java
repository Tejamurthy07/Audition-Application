package in.teja.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.Cloudinary;

import in.teja.dto.MediaResponseDTO;
import in.teja.entity.MediaFile;
import in.teja.repository.MediaRepository;
import in.teja.service.MediaService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MediaServiceImpl implements MediaService {

    private final Cloudinary cloudinary;
    private final MediaRepository mediaRepository;

    @Override
    public MediaResponseDTO upload(MultipartFile file) {

        validateFile(file);

        try {

            Map<?, ?> uploadResult =
                    cloudinary.uploader().upload(file.getBytes(), Map.of());

            MediaFile mediaFile = MediaFile.builder()
                    .fileName(file.getOriginalFilename())
                    .fileType(file.getContentType())
                    .fileSize(file.getSize())
                    .url(uploadResult.get("secure_url").toString())
                    .publicId(uploadResult.get("public_id").toString())
                    .uploadedAt(LocalDateTime.now())
                    .build();

            mediaFile = mediaRepository.save(mediaFile);

            return MediaResponseDTO.builder()
                    .id(mediaFile.getId())
                    .fileName(mediaFile.getFileName())
                    .url(mediaFile.getUrl())
                    .publicId(mediaFile.getPublicId())
                    .build();

        } catch (IOException e) {
            throw new RuntimeException("Failed to upload file", e);
        }
    }

    @Override
    public String delete(String publicId) {

        try {

            cloudinary.uploader().destroy(publicId, Map.of());

            mediaRepository.findByPublicId(publicId)
                    .ifPresent(mediaRepository::delete);

            return "File deleted successfully";

        } catch (IOException e) {
            throw new RuntimeException("Failed to delete file", e);
        }
    }

    private void validateFile(MultipartFile file) {

        if (file.isEmpty()) {
            throw new RuntimeException("File cannot be empty");
        }

        long maxSize = 50 * 1024 * 1024;

        if (file.getSize() > maxSize) {
            throw new RuntimeException("File size exceeds 50MB");
        }

        String contentType = file.getContentType();

        if (contentType == null ||
                !(contentType.equals("image/jpeg")
                || contentType.equals("image/png")
                || contentType.equals("video/mp4")
                || contentType.equals("application/pdf"))) {

            throw new RuntimeException("Unsupported file type");
        }
    }
}