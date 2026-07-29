package dev.misfit.Authentication.services.impl;

import dev.misfit.Authentication.dtos.BusinessRequest;
import dev.misfit.Authentication.dtos.BusinessResponse;
import dev.misfit.Authentication.dtos.CategoryResponse;
import dev.misfit.Authentication.dtos.CityResponse;
import dev.misfit.Authentication.entities.*;
import dev.misfit.Authentication.entities.enums.BusinessStatus;
import dev.misfit.Authentication.exceptions.ResourceNotFoundException;
import dev.misfit.Authentication.repositories.*;
import dev.misfit.Authentication.services.BusinessService;
import dev.misfit.Authentication.services.ImageUploadService;
import dev.misfit.Authentication.services.S3Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Locale;

@Service
public class BusinessServiceImpl implements BusinessService {

    private final BusinessRepository businessRepository;
    private final BusinessImageRepository businessImageRepository;
    private final CategoryRepository categoryRepository;
    private final CityRepository cityRepository;
    private final UserRepository userRepository;
    private final EnquiryRepository enquiryRepository;
    private final ReviewRepository reviewRepository;
    private final S3Service s3Service;
    private final ImageUploadService imageUploadService;
    private final BusinessServiceEntityRepository businessServiceEntityRepository;

    public BusinessServiceImpl(
            BusinessRepository businessRepository,
            BusinessImageRepository businessImageRepository,
            CategoryRepository categoryRepository,
            CityRepository cityRepository,
            UserRepository userRepository,
            EnquiryRepository enquiryRepository,
            ReviewRepository reviewRepository, S3Service s3Service, ImageUploadService imageUploadService, BusinessServiceEntityRepository businessServiceEntityRepository
    ) {
        this.businessRepository = businessRepository;
        this.businessImageRepository = businessImageRepository;
        this.categoryRepository = categoryRepository;
        this.cityRepository = cityRepository;
        this.userRepository = userRepository;
        this.enquiryRepository = enquiryRepository;
        this.reviewRepository = reviewRepository;
        this.s3Service = s3Service;
        this.imageUploadService = imageUploadService;
        this.businessServiceEntityRepository = businessServiceEntityRepository;
    }

    @Override
    @Transactional
    public BusinessResponse registerBusiness(
            BusinessRequest businessRequest,
            MultipartFile logo,
            MultipartFile coverImage,
            List<MultipartFile> galleryImages,
            String userEmail
    ) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new UsernameNotFoundException("User doesn't exist in database with email: " + userEmail));
        System.out.println(businessRequest.getBusinessName().toLowerCase(Locale.ROOT).replace(" ", "-"));

        if (businessRepository.existsBySlug(businessRequest.getBusinessName().toLowerCase(Locale.ROOT).replace(" ", "-"))) {
            throw new BadCredentialsException("Business name taken");
        }

        Category category = categoryRepository.findBySlug(businessRequest.getCategory().toLowerCase(Locale.ROOT).replace(" ", "-"))
                .orElseGet(() -> {
                            Category build = Category.builder()
                                    .name(businessRequest.getCategory())
                                    .slug(businessRequest.getCategory().toLowerCase(Locale.ROOT))
                                    .build();
                            return categoryRepository.save(build);
                        }
                );

        CategoryResponse categoryResponse = convertCategoryToCategoryResponse(category);

        City city = cityRepository.findBySlug(businessRequest.getCity().toLowerCase(Locale.ROOT))
                .orElseGet(() -> {
                    City unsavedCity = City.builder()
                            .name(businessRequest.getCity())
                            .slug(businessRequest.getCity().toLowerCase(Locale.ROOT))
                            .state(businessRequest.getState())
                            .build();
                    return cityRepository.save(unsavedCity);
                });

        CityResponse cityResponse = convertCityToCityResponse(city);

        List<BusinessServiceEntity> services = (businessRequest.getServices() == null ? List.<String>of() : businessRequest.getServices())
                .stream()
                .map((service) -> BusinessServiceEntity.builder().serviceName(service).build())
                .toList();

//        String logoUrl = (logo != null && !logo.isEmpty()) ? s3Service.uploadFile(logo) : "";
        String logoUrl = (logo != null && !logo.isEmpty()) ? imageUploadService.uploadFile(logo) : "";
//        String coverImageUrl = (coverImage != null && !coverImage.isEmpty()) ? s3Service.uploadFile(coverImage) : "";
        String coverImageUrl = (coverImage != null && !coverImage.isEmpty()) ? imageUploadService.uploadFile(coverImage) : "";

        List<String> galleryImageUrl = (galleryImages == null) ? List.of() : galleryImages.stream()
                .filter(image -> image != null && !image.isEmpty())
//                .map(s3Service::uploadFile)
                .map(imageUploadService::uploadFile)
                .toList();

        List<BusinessImage> unsavedBusinessImages = galleryImageUrl.stream()
                .map(lst -> BusinessImage.builder()
                        .imagePath(lst)
                        .altText("")
                        .build())
                .toList();

//        List<BusinessImage> businessImages = new ArrayList<>();

        // businessRequest -> business
        Business unsavedBusiness = convertBusinessRequestToBusiness(businessRequest,
                category,
                city,
                user,
                services,
                logoUrl,
                coverImageUrl,
                unsavedBusinessImages
        );

        // business -> businessResponse
        Business business = businessRepository.save(unsavedBusiness);
        services.forEach(service -> service.setBusiness(business));
        businessServiceEntityRepository.saveAll(services);
        if (!unsavedBusinessImages.isEmpty()) {
            unsavedBusinessImages.forEach(businessImage -> businessImage.setBusiness(business));
            businessImageRepository.saveAll(unsavedBusinessImages);
        }

        return convertBusinessToBusinessResponse(business, categoryResponse, cityResponse);
    }

    private BusinessResponse convertBusinessToBusinessResponse(Business business, CategoryResponse categoryResponse, CityResponse cityResponse) {
        return BusinessResponse.builder()
                .id(business.getId())
                .businessName(business.getBusinessName())
                .slug(business.getSlug())
                .logo(business.getLogo())
                .coverImage(business.getCoverImage())
                .category(categoryResponse)
                .description(business.getDescription())
                .address(business.getAddress())
                .area(business.getArea())
                .city(cityResponse)
                .state(business.getState())
                .mobileNumber(business.getPhoneNumber())
                .whatsappNumber(business.getWhatsappNumber())
                .email(business.getEmail())
                .website(business.getWebsite())
                .googleMapsEmbed(business.getGoogleMapsEmbed())
                .rating(business.getRating())
                .totalReviews(business.getTotalReviews())
                .verified(business.getStatus().equals(BusinessStatus.APPROVED))
                .latest(true)
                .featured(true)
                .services(business.getServices().stream().map(BusinessServiceEntity::getServiceName).toList())
                .galleryImages(business.getImages().stream().map(BusinessImage::getImagePath).toList())
                .build();
    }

    private Business convertBusinessRequestToBusiness(
            BusinessRequest request,
            Category category,
            City city,
            User user,
            List<BusinessServiceEntity> businessService,
            String logoUrl,
            String coverImageUrl,
            List<BusinessImage> galleryImages
    ) {
        return Business.builder()
                .businessName(request.getBusinessName())
                .slug(request.getBusinessName().toLowerCase(Locale.ROOT).replace(" ", "-"))
                .category(category)
                .description(request.getDescription())
                .address(request.getAddress())
                .area(request.getArea())
                .city(city)
                .state(request.getState())
                .phoneNumber(request.getPhoneNumber())
                .whatsappNumber(request.getWhatsappNumber())
                .email(request.getEmail())
                .website(request.getWebsite())
                .logo(logoUrl)
                .coverImage(coverImageUrl)
                .status(BusinessStatus.APPROVED)
                .googleMapsEmbed(request.getGoogleMapsEmbed())
                .owner(user)
                .images(galleryImages)
                .services(businessService)
                .build();
    }

    private CategoryResponse convertCategoryToCategoryResponse(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .slug(category.getSlug())
                .build();
    }

    private CityResponse convertCityToCityResponse(City city) {
        return CityResponse.builder()
                .id(city.getId())
                .name(city.getName())
                .state(city.getState())
                .slug(city.getSlug())
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusinessResponse> getAllBusinesses() {
        return businessRepository.findAll()
                .stream()
                .filter(business -> business.getStatus() == BusinessStatus.APPROVED)
                .map(business -> convertBusinessToBusinessResponse(
                        business,
                        convertCategoryToCategoryResponse(business.getCategory()),
                        convertCityToCityResponse(business.getCity()))
                ).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public BusinessResponse getBusiness(String slug) {
        Business business = businessRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Business not found with slug : " + slug));
        return convertBusinessToBusinessResponse(
                business,
                convertCategoryToCategoryResponse(business.getCategory()),
                convertCityToCityResponse(business.getCity())
        );
    }

    @Override
    public BusinessResponse updateBusiness(BusinessRequest businessRequest) {
        return null;
    }

    @Override
    public void deleteBusiness(long businessId) {
        Business business = businessRepository.findById(businessId)
                .orElseThrow(() -> new ResourceNotFoundException("Business not found with id : " + businessId));
        business.setStatus(BusinessStatus.DELETED);
        businessRepository.save(business);
    }

    @Override
    public Page<BusinessResponse> searchBusinesses(String slug, String category, String state, String city, String area, Pageable pageable) {
        Specification<Business> spec = Specification.where(BusinessSpecs.isVerified());

        if (slug != null && !slug.isBlank()) {
            String replace = slug.toLowerCase(Locale.ROOT).replace(" ", "-");
            spec = spec.and(BusinessSpecs.hasSlug(replace));
        }
        if (category != null && !category.isBlank()) {
            spec = spec.and(BusinessSpecs.hasCategory(category));
        }
        if (state != null && !state.isBlank()) {
            spec = spec.and(BusinessSpecs.hasState(state));
        }
        if (city != null && !city.isBlank()) {
            spec = spec.and(BusinessSpecs.hasCity(city));
        }
        if (area != null && !area.isBlank()) {
            spec = spec.and(BusinessSpecs.hasArea(area));
        }

        Page<Business> businessPage = businessRepository.findAll(spec, pageable);

        return businessPage.map(business -> convertBusinessToBusinessResponse(
                business,
                convertCategoryToCategoryResponse(business.getCategory()),
                convertCityToCityResponse(business.getCity())
        ));
    }
}
