package com.product_review_analyzer.dtos;

import lombok.Data;

@Data
public class ReviewResponseDTO {

    private Long id;
    private String userName;
    private int rating;
    private String comment;
}