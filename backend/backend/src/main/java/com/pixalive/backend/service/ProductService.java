package com.pixalive.backend.service;

import com.pixalive.backend.dto.ProductDto;
import java.util.List;

public interface ProductService {
    ProductDto create(ProductDto dto);
    List<ProductDto> getAll();
    ProductDto getById(Long id);
    ProductDto update(Long id, ProductDto dto);
    void delete(Long id);
}
