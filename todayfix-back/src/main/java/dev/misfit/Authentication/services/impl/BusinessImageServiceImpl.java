package dev.misfit.Authentication.services.impl;

import dev.misfit.Authentication.repositories.BusinessImageRepository;
import dev.misfit.Authentication.services.BusinessImageService;
import org.springframework.stereotype.Service;

@Service
public class BusinessImageServiceImpl implements BusinessImageService {
    private final BusinessImageRepository businessImageRepository;

    public BusinessImageServiceImpl(BusinessImageRepository businessImageRepository) {
        this.businessImageRepository = businessImageRepository;
    }
}
