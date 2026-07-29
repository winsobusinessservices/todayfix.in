package dev.misfit.Authentication.dtos;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EnquiryResponse {
    private Long id;
    private String name;
    private String mobile;
    private String email;
    private String serviceRequired;
    private String city;
    private String message;
    private boolean contacted;
    private String status;
    private LocalDateTime createdAt;
    private Long businessId;
    private String businessName;
    private String businessSlug;
}
