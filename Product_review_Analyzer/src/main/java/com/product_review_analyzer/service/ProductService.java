package com.product_review_analyzer.service;

import com.product_review_analyzer.dtos.ProductRequestDTO;
import com.product_review_analyzer.dtos.ProductResponseDTO;

import java.util.List;

public interface ProductService {

    ProductResponseDTO addProduct(ProductRequestDTO dto);

    List<ProductResponseDTO> getAllProducts();

    List<ProductResponseDTO> getTopRatedProducts();

    void deleteProduct(Long productId);
}