package dev.misfit.Authentication.dtos;

import com.fasterxml.jackson.annotation.JsonInclude;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@ToString
@JsonInclude(JsonInclude.Include.NON_NULL)
public class BusinessRequest {
    private String businessName;
    private String category;
    @Column(length = 15)
    private String phoneNumber;
    @Column(length = 15)
    private String whatsappNumber;
    @Email
    private String email;
    private String website;
    private String description;
    private String address;
    private String city;
    private String state;
    private String area;
    private String googleMapsEmbed;
    private List<String> services;
}
