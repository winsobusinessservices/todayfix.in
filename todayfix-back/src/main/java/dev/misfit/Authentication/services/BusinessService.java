package dev.misfit.Authentication.services;

import dev.misfit.Authentication.dtos.BusinessRequest;
import dev.misfit.Authentication.dtos.BusinessResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
public interface BusinessService {

    BusinessResponse registerBusiness(BusinessRequest businessRequest, MultipartFile logo, MultipartFile coverImage, List<MultipartFile> galleryImages, String userEmail);   //Register business

    List<BusinessResponse> getAllBusinesses();  //Get all businesses

    BusinessResponse getBusiness(String slug);  //Get business

    BusinessResponse updateBusiness(BusinessRequest businessRequest);   //Update business

    void deleteBusiness(long businessId);   //Delete business

    Page<BusinessResponse> searchBusinesses(String slug, String category, String state, String city, String area, Pageable pageable);
}
