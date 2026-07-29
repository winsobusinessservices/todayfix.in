package dev.misfit.Authentication.services.impl;

import dev.misfit.Authentication.repositories.ReviewRepository;
import dev.misfit.Authentication.services.ReviewService;
import org.springframework.stereotype.Service;

@Service
public class ReviewServiceImpl implements ReviewService {
    private final ReviewRepository reviewRepository;

    public ReviewServiceImpl(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }
}
