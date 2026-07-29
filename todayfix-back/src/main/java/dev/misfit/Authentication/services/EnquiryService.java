package dev.misfit.Authentication.services;

import dev.misfit.Authentication.dtos.EnquiryRequest;
import dev.misfit.Authentication.dtos.EnquiryResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface EnquiryService {
    EnquiryResponse createEnquiry(EnquiryRequest enquiryRequest);

    List<EnquiryResponse> getAllEnquiries();

    EnquiryResponse getEnquiry(Long enquiryId);

    EnquiryResponse updateEnquiry(Long enquiryId, EnquiryRequest enquiryRequest);

    EnquiryResponse setContacted(Long enquiryId, boolean contacted);

    void deleteEnquiry(Long enquiryId);
}
