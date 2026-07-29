package dev.misfit.Authentication.services.impl;

import dev.misfit.Authentication.dtos.UserDto;
import dev.misfit.Authentication.entities.enums.Roles;
import dev.misfit.Authentication.services.AuthService;
import dev.misfit.Authentication.services.UserService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;

    public AuthServiceImpl( UserService userService, PasswordEncoder passwordEncoder) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
    }


    @Override
    public UserDto registerUser(UserDto userDto) {

        userDto.setPassword(passwordEncoder.encode(userDto.getPassword()));
        userDto.setEnable(true);
        userDto.setRoles(String.valueOf(Roles.USER));
        return userService.createUser(userDto);
    }
}