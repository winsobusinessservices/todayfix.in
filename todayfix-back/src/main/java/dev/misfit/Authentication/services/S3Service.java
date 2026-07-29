package dev.misfit.Authentication.services;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public interface S3Service {
    String uploadFile(MultipartFile file);
    byte[] downloadFile(String fileName);
    boolean deleteFile(String fileName);
}
