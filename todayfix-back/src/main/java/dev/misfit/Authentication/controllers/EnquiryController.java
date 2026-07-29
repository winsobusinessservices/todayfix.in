package dev.misfit.Authentication.controllers;

import dev.misfit.Authentication.dtos.EnquiryRequest;
import dev.misfit.Authentication.dtos.EnquiryResponse;
import dev.misfit.Authentication.services.EnquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/enquiries")
public class EnquiryController {

    private final EnquiryService enquiryService;

    public EnquiryController(EnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @PostMapping
    public ResponseEntity<EnquiryResponse> createEnquiry(@Valid @RequestBody EnquiryRequest enquiryRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(enquiryService.createEnquiry(enquiryRequest));
    }

    @GetMapping
    public ResponseEntity<List<EnquiryResponse>> getAllEnquiries() {
        return ResponseEntity.ok(enquiryService.getAllEnquiries());
    }

    @GetMapping("/{enquiryId}")
    public ResponseEntity<EnquiryResponse> getEnquiry(@PathVariable Long enquiryId) {
        return ResponseEntity.ok(enquiryService.getEnquiry(enquiryId));
    }

    @PutMapping("/{enquiryId}")
    public ResponseEntity<EnquiryResponse> updateEnquiry(
            @PathVariable Long enquiryId,
            @RequestBody EnquiryRequest enquiryRequest
    ) {
        return ResponseEntity.ok(enquiryService.updateEnquiry(enquiryId, enquiryRequest));
    }

    @PatchMapping("/{enquiryId}/contacted")
    public ResponseEntity<EnquiryResponse> setContacted(
            @PathVariable Long enquiryId,
            @RequestParam(defaultValue = "true") boolean contacted
    ) {
        return ResponseEntity.ok(enquiryService.setContacted(enquiryId, contacted));
    }

    @DeleteMapping("/{enquiryId}")
    public ResponseEntity<Void> deleteEnquiry(@PathVariable Long enquiryId) {
        enquiryService.deleteEnquiry(enquiryId);
        return ResponseEntity.noContent().build();
    }
}
