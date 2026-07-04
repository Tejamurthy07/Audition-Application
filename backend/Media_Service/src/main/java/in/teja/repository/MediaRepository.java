package in.teja.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import in.teja.entity.MediaFile;

public interface MediaRepository extends JpaRepository<MediaFile, Long> {

		Optional<MediaFile> findByPublicId(String publicId);

	    boolean existsByPublicId(String publicId);
}
