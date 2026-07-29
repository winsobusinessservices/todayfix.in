package dev.misfit.Authentication.dtos;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@ToString
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CityResponse {
    private Long id;
    private String name;
    private String slug;
    private String state;
}
