package dev.misfit.Authentication.dtos;

import com.fasterxml.jackson.annotation.JsonInclude;
import dev.misfit.Authentication.entities.Category;
import dev.misfit.Authentication.entities.City;
import lombok.*;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@ToString
@JsonInclude(JsonInclude.Include.NON_NULL)
public class BusinessResponse {
    private Long id;
    private String businessName;
    private String slug;
    private String logo;
    private String coverImage;
    private CategoryResponse category;
    private String description;
    private String address;
    private String area;
    private CityResponse city;
    private String state;
    private String mobileNumber;
    private String whatsappNumber;
    private String email;
    private String website;
    private String googleMapsEmbed;
    private Double rating;
    private Integer totalReviews;
    private boolean verified;
    private boolean latest;
    private boolean featured;
    private List<String> services; // ['Interior Designer Bangalore', 'Modular Kitchen', 'Office Interiors'],
    private List<String> galleryImages;
}
