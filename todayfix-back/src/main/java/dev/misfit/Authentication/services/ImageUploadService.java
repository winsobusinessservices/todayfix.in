package dev.misfit.Authentication.services;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public interface ImageUploadService {
    String uploadFile(MultipartFile file);

    // Delete file logic
    boolean deleteFile(String fileName);
}
