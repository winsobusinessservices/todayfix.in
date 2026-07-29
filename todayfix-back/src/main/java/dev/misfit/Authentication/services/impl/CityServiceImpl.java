package dev.misfit.Authentication.services.impl;

import dev.misfit.Authentication.repositories.CityRepository;
import dev.misfit.Authentication.services.CityService;
import org.springframework.stereotype.Service;

@Service
public class CityServiceImpl implements CityService {
    
    private final CityRepository cityRepository;

    public CityServiceImpl(CityRepository cityRepository) {
        this.cityRepository = cityRepository;
    }
}
