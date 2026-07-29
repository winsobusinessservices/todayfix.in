package dev.misfit.Authentication.repositories;

import dev.misfit.Authentication.entities.Review;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReviewRepository extends JpaRepository<Review, Long> {
}
