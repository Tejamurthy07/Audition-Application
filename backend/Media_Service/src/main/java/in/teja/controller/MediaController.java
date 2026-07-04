package in.teja.controller;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import in.teja.dto.MediaResponseDTO;
import in.teja.service.MediaService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/media")
@RequiredArgsConstructor
public class MediaController {

    private final MediaService mediaService;

    @PostMapping(
            value = "/upload",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<MediaResponseDTO> upload(
            @RequestParam("file") MultipartFile file) {

        return ResponseEntity.ok(mediaService.upload(file));
    }

    @DeleteMapping("/{publicId}")
    public ResponseEntity<String> delete(
            @PathVariable String publicId) {

        return ResponseEntity.ok(
                mediaService.delete(publicId));
    }
}