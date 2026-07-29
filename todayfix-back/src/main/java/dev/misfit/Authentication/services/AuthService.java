package dev.misfit.Authentication.services;

import dev.misfit.Authentication.dtos.UserDto;
import org.springframework.stereotype.Service;

@Service
public interface AuthService {
    UserDto registerUser(UserDto userDto);
}
