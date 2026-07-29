package dev.misfit.Authentication.services.impl;

import dev.misfit.Authentication.dtos.EnquiryRequest;
import dev.misfit.Authentication.dtos.EnquiryResponse;
import dev.misfit.Authentication.entities.Business;
import dev.misfit.Authentication.entities.Enquiry;
import dev.misfit.Authentication.exceptions.ResourceNotFoundException;
import dev.misfit.Authentication.repositories.BusinessRepository;
import dev.misfit.Authentication.repositories.EnquiryRepository;
import dev.misfit.Authentication.services.EnquiryService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class EnquiryServiceImpl implements EnquiryService {
    private final EnquiryRepository enquiryRepository;
    private final BusinessRepository businessRepository;

    public EnquiryServiceImpl(EnquiryRepository enquiryRepository, BusinessRepository businessRepository) {
        this.enquiryRepository = enquiryRepository;
        this.businessRepository = businessRepository;
    }

    @Override
    @Transactional
    public EnquiryResponse createEnquiry(EnquiryRequest enquiryRequest) {
        Business business = resolveBusiness(enquiryRequest);

        Enquiry enquiry = Enquiry.builder()
                .name(required(enquiryRequest.getName(), "Name"))
                .mobile(required(enquiryRequest.getMobile(), "Mobile"))
                .email(required(enquiryRequest.getEmail(), "Email"))
                .serviceRequired(required(enquiryRequest.getServiceRequired(), "Service required"))
                .city(required(enquiryRequest.getCity(), "City"))
                .message(required(enquiryRequest.getMessage(), "Message"))
                .contacted(Boolean.TRUE.equals(enquiryRequest.getContacted()))
                .createdAt(LocalDateTime.now())
                .business(business)
                .build();

        return toResponse(enquiryRepository.save(enquiry));
    }

    @Override
    @Transactional(readOnly = true)
    public List<EnquiryResponse> getAllEnquiries() {
        return enquiryRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public EnquiryResponse getEnquiry(Long enquiryId) {
        return toResponse(getEnquiryEntity(enquiryId));
    }

    @Override
    @Transactional
    public EnquiryResponse updateEnquiry(Long enquiryId, EnquiryRequest enquiryRequest) {
        Enquiry enquiry = getEnquiryEntity(enquiryId);

        if (enquiryRequest.getName() != null) enquiry.setName(required(enquiryRequest.getName(), "Name"));
        if (enquiryRequest.getMobile() != null) enquiry.setMobile(required(enquiryRequest.getMobile(), "Mobile"));
        if (enquiryRequest.getEmail() != null) enquiry.setEmail(required(enquiryRequest.getEmail(), "Email"));
        if (enquiryRequest.getServiceRequired() != null) {
            enquiry.setServiceRequired(required(enquiryRequest.getServiceRequired(), "Service required"));
        }
        if (enquiryRequest.getCity() != null) enquiry.setCity(required(enquiryRequest.getCity(), "City"));
        if (enquiryRequest.getMessage() != null) enquiry.setMessage(required(enquiryRequest.getMessage(), "Message"));
        if (enquiryRequest.getContacted() != null) enquiry.setContacted(enquiryRequest.getContacted());
        if (enquiryRequest.getBusinessId() != null || hasText(enquiryRequest.getBusinessSlug())) {
            enquiry.setBusiness(resolveBusiness(enquiryRequest));
        }

        return toResponse(enquiryRepository.save(enquiry));
    }

    @Override
    @Transactional
    public EnquiryResponse setContacted(Long enquiryId, boolean contacted) {
        Enquiry enquiry = getEnquiryEntity(enquiryId);
        enquiry.setContacted(contacted);
        return toResponse(enquiryRepository.save(enquiry));
    }

    @Override
    @Transactional
    public void deleteEnquiry(Long enquiryId) {
        Enquiry enquiry = getEnquiryEntity(enquiryId);
        enquiryRepository.delete(enquiry);
    }

    private Enquiry getEnquiryEntity(Long enquiryId) {
        return enquiryRepository.findById(enquiryId)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found with id : " + enquiryId));
    }

    private Business resolveBusiness(EnquiryRequest enquiryRequest) {
        if (enquiryRequest.getBusinessId() != null) {
            return businessRepository.findById(enquiryRequest.getBusinessId())
                    .orElseThrow(() -> new ResourceNotFoundException("Business not found with id : " + enquiryRequest.getBusinessId()));
        }

        if (hasText(enquiryRequest.getBusinessSlug())) {
            return businessRepository.findBySlug(enquiryRequest.getBusinessSlug().trim())
                    .orElseThrow(() -> new ResourceNotFoundException("Business not found with slug : " + enquiryRequest.getBusinessSlug()));
        }

        return null;
    }

    private EnquiryResponse toResponse(Enquiry enquiry) {
        Business business = enquiry.getBusiness();

        return EnquiryResponse.builder()
                .id(enquiry.getId())
                .name(enquiry.getName())
                .mobile(enquiry.getMobile())
                .email(enquiry.getEmail())
                .serviceRequired(enquiry.getServiceRequired())
                .city(enquiry.getCity())
                .message(enquiry.getMessage())
                .contacted(enquiry.isContacted())
                .status(enquiry.isContacted() ? "Contacted" : "New")
                .createdAt(enquiry.getCreatedAt())
                .businessId(business != null ? business.getId() : null)
                .businessName(business != null ? business.getBusinessName() : null)
                .businessSlug(business != null ? business.getSlug() : null)
                .build();
    }

    private String required(String value, String fieldName) {
        String cleanValue = clean(value);
        if (cleanValue == null || cleanValue.isBlank()) {
            throw new IllegalArgumentException(fieldName + " is required");
        }
        return cleanValue;
    }

    private String clean(String value) {
        return value == null ? null : value.trim();
    }

    private boolean hasText(String value) {
        return value != null && !value.trim().isBlank();
    }
}
