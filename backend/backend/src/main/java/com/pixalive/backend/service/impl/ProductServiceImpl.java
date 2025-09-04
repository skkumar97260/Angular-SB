package com.pixalive.backend.service.impl;

import com.pixalive.backend.dto.ProductDto;
import com.pixalive.backend.exception.ProductNotFoundException;
import com.pixalive.backend.model.Product;
import com.pixalive.backend.model.User;
import com.pixalive.backend.repository.ProductRepository;
import com.pixalive.backend.repository.UserRepository;
import com.pixalive.backend.service.ProductService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepo;
    private final UserRepository userRepo;

    public ProductServiceImpl(ProductRepository productRepo, UserRepository userRepo) {
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }

    @Override
    public ProductDto create(ProductDto dto) {
        User user = userRepo.findById(dto.getUserId())
                .orElseThrow(() -> new ProductNotFoundException("User not found with ID: " + dto.getUserId()));

        Product product = new Product(dto.getName(), dto.getPrice(), user);
        Product saved = productRepo.save(product);
        return ProductDto.fromEntity(saved);
    }

    @Override
    public List<ProductDto> getAll() {
        return productRepo.findAll()
                .stream()
                .map(ProductDto::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    public ProductDto getById(Long id) {
        Product product = productRepo.findById(id)
                .orElseThrow(() -> new ProductNotFoundException("Product not found with ID: " + id));
        return ProductDto.fromEntity(product);
    }

    @Override
    public ProductDto update(Long id, ProductDto dto) {
        Product existing = productRepo.findById(id)
                .orElseThrow(() -> new ProductNotFoundException("Product not found with ID: " + id));

        existing.setName(dto.getName());
        existing.setPrice(dto.getPrice());

        if (dto.getUserId() != null) {
            User user = userRepo.findById(dto.getUserId())
                    .orElseThrow(() -> new ProductNotFoundException("User not found with ID: " + dto.getUserId()));
            existing.setUser(user);
        }

        Product updated = productRepo.save(existing);
        return ProductDto.fromEntity(updated);
    }

    @Override
    public void delete(Long id) {
        Product existing = productRepo.findById(id)
                .orElseThrow(() -> new ProductNotFoundException("Product not found with ID: " + id));
        productRepo.delete(existing);
    }
}
