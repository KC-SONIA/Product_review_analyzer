package com.product_review_analyzer.service;

import com.product_review_analyzer.dtos.ProductRequestDTO;
import com.product_review_analyzer.dtos.ProductResponseDTO;
import com.product_review_analyzer.model.Product;
import com.product_review_analyzer.model.Review;
import com.product_review_analyzer.repository.ProductRepository;

import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public ProductResponseDTO addProduct(ProductRequestDTO dto) {

        if (dto == null || dto.getName() == null || dto.getName().isBlank() || dto.getCategory() == null || dto.getCategory().isBlank()) {
            throw new IllegalArgumentException("Product name and category are required");
        }

        Product product = new Product();
        product.setName(dto.getName().trim());
        product.setCategory(dto.getCategory().trim());

        Product savedProduct = productRepository.save(product);

        return mapToDTO(savedProduct);
    }

    @Override
    public List<ProductResponseDTO> getAllProducts() {

        return productRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProductResponseDTO> getTopRatedProducts() {

        return productRepository.findAll()
                .stream()
                .sorted(Comparator.comparingDouble(this::calculateAverageRating).reversed())
                .limit(5)
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteProduct(Long productId) {
        if (productId == null) {
            throw new IllegalArgumentException("Product ID cannot be null");
        }
        if (!productRepository.existsById(productId)) {
            throw new IllegalArgumentException("Product not found");
        }
        productRepository.deleteById(productId);
    }

    private double calculateAverageRating(Product product) {

        if (product.getReviews() == null || product.getReviews().isEmpty()) {
            return 0;
        }

        return product.getReviews()
                .stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0);
    }

    private ProductResponseDTO mapToDTO(Product product) {

        ProductResponseDTO dto = new ProductResponseDTO();

        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setCategory(product.getCategory());

        dto.setAverageRating(calculateAverageRating(product));

        return dto;
    }
}