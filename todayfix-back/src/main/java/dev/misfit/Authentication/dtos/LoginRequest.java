package dev.misfit.Authentication.dtos;

public record LoginRequest(
        String email,
        String password
) {
}
