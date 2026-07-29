package dev.misfit.Authentication.controllers;

import dev.misfit.Authentication.services.BusinessImageService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/business-image")
public class BusinessImageController {
    private final BusinessImageService businessImageService;

    public BusinessImageController(BusinessImageService businessImageService) {
        this.businessImageService = businessImageService;
    }
}
