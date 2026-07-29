package dev.misfit.Authentication.services.impl;

import dev.misfit.Authentication.repositories.CategoryRepository;
import dev.misfit.Authentication.services.CategoryService;
import org.springframework.stereotype.Service;

@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }
}
