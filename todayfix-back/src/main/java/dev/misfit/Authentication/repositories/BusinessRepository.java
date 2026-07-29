package dev.misfit.Authentication.repositories;

import dev.misfit.Authentication.entities.Business;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.Optional;


public interface BusinessRepository extends JpaRepository<Business, Long>, JpaSpecificationExecutor<Business> {
    boolean existsBySlug(String slug);
    Optional<Business> findBySlug(String slug);
}
