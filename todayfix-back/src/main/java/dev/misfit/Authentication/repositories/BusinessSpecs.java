package dev.misfit.Authentication.repositories;

import dev.misfit.Authentication.entities.Business;
import dev.misfit.Authentication.entities.Category;
import dev.misfit.Authentication.entities.City;
import jakarta.persistence.criteria.Join;
import org.springframework.data.jpa.domain.Specification;

public class BusinessSpecs {
    public static Specification<Business> isVerified() {
        return ((root, query, criteriaBuilder) ->
                criteriaBuilder.equal(root.get("status"), dev.misfit.Authentication.entities.enums.BusinessStatus.APPROVED)
        );
    }

    public static Specification<Business> hasSlug(String slug) {
        return ((root, query, criteriaBuilder) ->
                criteriaBuilder.like(criteriaBuilder.lower(root.get("slug")), "%" + slug.toLowerCase() + "%")
        );
    }

    public static Specification<Business> hasCategory(String categoryName) {
        return ((root, query, criteriaBuilder) -> {
            if (categoryName == null || categoryName.trim().isEmpty()) {
                return criteriaBuilder.conjunction();
            }
            Join<Business, Category> categoryJoin = root.join("category");
            return criteriaBuilder.like(
                    criteriaBuilder.lower(categoryJoin.get("name")),
                    "%" + categoryName.toLowerCase() + "%"
            );
        });
    }

    public static Specification<Business> hasState(String state) {
        return ((root, query, criteriaBuilder) ->
                criteriaBuilder.equal(criteriaBuilder.lower(root.get("state")), state.toLowerCase())
        );
    }

    public static Specification<Business> hasCity(String city) {
        return ((root, query, criteriaBuilder) -> {
            Join<Business, City> cityJoin = root.join("city");
            return criteriaBuilder.like(
                    criteriaBuilder.lower(cityJoin.get("name")),
                    "%" + city.toLowerCase() + "%"
            );
        });
    }

    public static Specification<Business> hasArea(String area) {
        return ((root, query, criteriaBuilder) ->
                criteriaBuilder.like(criteriaBuilder.lower(root.get("area")), "%" + area.toLowerCase() + "%")
        );
    }
}
