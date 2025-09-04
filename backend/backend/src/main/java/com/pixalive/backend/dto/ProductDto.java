package com.pixalive.backend.dto;

import com.pixalive.backend.model.Product;

public class ProductDto {
    private Long id;
    private String name;
    private Double price;
    private Long userId;

    public ProductDto() {}

    public ProductDto(Long id, String name, Double price, Long userId) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.userId = userId;
    }

    // ✅ Mapper: entity → dto
    public static ProductDto fromEntity(Product product) {
        return new ProductDto(
                product.getId(),
                product.getName(),
                product.getPrice(),
                product.getUser() != null ? product.getUser().getId() : null
        );
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}
