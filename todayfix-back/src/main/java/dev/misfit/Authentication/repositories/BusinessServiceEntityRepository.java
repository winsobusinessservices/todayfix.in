package dev.misfit.Authentication.repositories;

import dev.misfit.Authentication.entities.BusinessServiceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BusinessServiceEntityRepository extends JpaRepository<BusinessServiceEntity, Long> {
}
