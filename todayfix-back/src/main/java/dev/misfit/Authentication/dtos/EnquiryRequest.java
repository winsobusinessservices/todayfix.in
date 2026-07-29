package dev.misfit.Authentication.dtos;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EnquiryRequest {
    @NotBlank
    private String name;

    @NotBlank
    private String mobile;

    @NotBlank
    @Email
    private String email;

    @NotBlank
    private String serviceRequired;

    @NotBlank
    private String city;

    @NotBlank
    private String message;

    private Boolean contacted;
    private Long businessId;
    private String businessSlug;
}
