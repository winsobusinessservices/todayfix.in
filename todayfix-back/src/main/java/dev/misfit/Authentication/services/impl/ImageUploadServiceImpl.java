package dev.misfit.Authentication.services.impl;

import dev.misfit.Authentication.services.ImageUploadService;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Objects;

@Service
public class ImageUploadServiceImpl implements ImageUploadService {

    private final Path filePath;
    private final String uploadUrl;

    public ImageUploadServiceImpl(
            @Value("${file.upload_dir}") String uploadDir,
            @Value("${file.upload_url}") String uploadUrl
    ) {
        this.filePath = Paths.get(System.getProperty("user.dir")).resolve(uploadDir);
        this.uploadUrl = uploadUrl;
        init();
    }

    @PostConstruct
    public void init() {
        try {
            Files.createDirectories(this.filePath);
        } catch (IOException e) {
            throw new RuntimeException("Could not create the upload directory!", e);
        }
    }

    @Override
    public String uploadFile(MultipartFile file) {
        // Clean paths to prevent Path Traversal vulnerabilities
        String fileName = StringUtils.cleanPath(Objects.requireNonNull(file.getOriginalFilename()));

        try {
            if (fileName.contains("..")) {
                throw new RuntimeException("Filename contains invalid path sequence: " + fileName);
            }

            // Target path inside our configured directory
            Path targetLocation = this.filePath.resolve(fileName);

            // Save the file (Overwrite if a file with the same name exists)
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            return uploadUrl + "/file/" + fileName;
        } catch (IOException e) {
            throw new RuntimeException("Could not store file " + fileName + ". Please try again!", e);
        }
    }

    // Delete file logic
    @Override
    public boolean deleteFile(String fileName) {
        try {
            Path filePath = this.filePath.resolve(fileName).normalize();

            // Ensure the application does not delete files outside the target directory
            if (!filePath.getParent().equals(this.filePath)) {
                throw new RuntimeException("Permission denied to access this path.");
            }

            return Files.deleteIfExists(filePath);
        } catch (IOException e) {
            throw new RuntimeException("Could not delete file " + fileName, e);
        }
    }
}
