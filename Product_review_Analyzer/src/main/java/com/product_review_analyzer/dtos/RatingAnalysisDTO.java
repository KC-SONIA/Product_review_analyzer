package com.product_review_analyzer.dtos;

import lombok.Data;

@Data
public class RatingAnalysisDTO {

    private String productName;
    private double averageRating;
    private long totalReviews;
    private double maxRating;
    private double minRating;
}