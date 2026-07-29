package dev.misfit.Authentication.controllers;

import dev.misfit.Authentication.services.CityService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/city")
public class CityController {

    private final CityService cityService;

    public CityController(CityService cityService) {
        this.cityService = cityService;
    }

//    GET /cities
//    POST /cities
//    PUT /cities/{id}
//    DELETE /cities/{id}
}
