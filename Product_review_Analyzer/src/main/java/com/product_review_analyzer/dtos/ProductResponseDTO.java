package com.product_review_analyzer.dtos;

import lombok.Data;

@Data
public class ProductResponseDTO {

    private Long id;
    private String name;
    private String category;
    private double averageRating;
}