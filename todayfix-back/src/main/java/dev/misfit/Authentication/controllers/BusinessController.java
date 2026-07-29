package dev.misfit.Authentication.controllers;

import dev.misfit.Authentication.dtos.BusinessRequest;
import dev.misfit.Authentication.dtos.BusinessResponse;
import dev.misfit.Authentication.services.BusinessService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/")
public class BusinessController {

    private final BusinessService businessService;

    public BusinessController(BusinessService businessService) {
        this.businessService = businessService;
    }

    //POST /businesses
    @PostMapping(path = "/businesses", consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    ResponseEntity<BusinessResponse> registerBusiness(
            @RequestPart(value = "businessRequest", required = true) BusinessRequest businessRequest,
            @RequestPart(value = "logo", required = false) MultipartFile logo,
            @RequestPart(value = "coverImage", required = false) MultipartFile coverImage,
            @RequestPart(value = "galleryImages", required = false) List<MultipartFile> galleryImages,
            @AuthenticationPrincipal String userEmail
    ) {
        return new ResponseEntity<>(businessService.registerBusiness(businessRequest, logo, coverImage, galleryImages, userEmail), HttpStatus.CREATED);
    }

    //GET /businesses
    @GetMapping("/businesses")
    ResponseEntity<List<BusinessResponse>> getAllBusinesses() {
        return new ResponseEntity<>(businessService.getAllBusinesses(), HttpStatus.OK);
    }

    //GET /businesses/{slug}
    @GetMapping("/businesses/{slug}")
    ResponseEntity<BusinessResponse> getBusiness(@PathVariable String slug) {
        return new ResponseEntity<>(businessService.getBusiness(slug), HttpStatus.OK);
    }

    //PUT /businesses
//    @PutMapping("/businesses")
    ResponseEntity<BusinessResponse> updateBusiness(@RequestBody BusinessRequest businessRequest) {
        return new ResponseEntity<>(businessService.updateBusiness(businessRequest), HttpStatus.ACCEPTED);
    }

    //DELETE /businesses/{id}
    @DeleteMapping("/businesses/{id}")
    ResponseEntity<Void> deleteBusiness(@PathVariable long id) {
        businessService.deleteBusiness(id);
        return new ResponseEntity<>(HttpStatus.ACCEPTED);
    }

    @GetMapping("/businesses/search")
    public ResponseEntity<Page<BusinessResponse>> search(
            @RequestParam(required = false) String slug,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String area,
            @PageableDefault(size = 10) Pageable pageable
    ) {
        Page<BusinessResponse> results = businessService.searchBusinesses(slug, category, state, city, area, pageable);
        return ResponseEntity.ok(results);
    }
}
