package com.pixalive.backend.controller;

import com.pixalive.backend.dto.ProductDto;
import com.pixalive.backend.response.ApiResponse;
import com.pixalive.backend.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<ApiResponse<ProductDto>> create(@RequestBody ProductDto dto) {
        ProductDto created = productService.create(dto);
        return ResponseEntity.ok(new ApiResponse<>("Product created successfully", created));
    }

    // READ ALL
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<ProductDto>>> getAll() {
        List<ProductDto> products = productService.getAll();
        return ResponseEntity.ok(new ApiResponse<>("Products fetched successfully", products));
    }

    // READ ONE ✅ expects ?id=1
    @GetMapping
    public ResponseEntity<ApiResponse<ProductDto>> getById(@RequestParam Long id) {
        ProductDto product = productService.getById(id);
        return ResponseEntity.ok(new ApiResponse<>("Product fetched successfully", product));
    }

    // UPDATE ✅ expects ?id=1
    @PutMapping
    public ResponseEntity<ApiResponse<ProductDto>> update(@RequestParam Long id, @RequestBody ProductDto dto) {
        ProductDto updated = productService.update(id, dto);
        return ResponseEntity.ok(new ApiResponse<>("Product updated successfully", updated));
    }

    // DELETE ✅ expects ?id=1
    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> delete(@RequestParam Long id) {
        productService.delete(id);
        return ResponseEntity.ok(new ApiResponse<>("Product deleted successfully", null));
    }
}
