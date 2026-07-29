package dev.misfit.Authentication.dtos;

import dev.misfit.Authentication.entities.enums.Provider;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserDto {
    private UUID id;
    private String email;
    private String name;
    private String password;
    private String image;
    private Boolean enable = true;
    private Instant createdAt = Instant.now();
    private Instant updatedAt = Instant.now();
    private Provider provider = Provider.LOCAL;
    // Changed from Set<RoleDto> to String so ModelMapper can map the Roles enum directly.
    // The Roles enum's toString() returns e.g. "USER" or "ADMIN".
    private String roles;
}
