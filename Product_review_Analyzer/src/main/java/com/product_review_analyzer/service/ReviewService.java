package com.product_review_analyzer.service;

import com.product_review_analyzer.dtos.ReviewRequestDTO;
import com.product_review_analyzer.dtos.ReviewResponseDTO;
import com.product_review_analyzer.dtos.RatingAnalysisDTO;

import java.util.List;

public interface ReviewService {

    ReviewResponseDTO addReview(Long productId, ReviewRequestDTO dto);

    List<ReviewResponseDTO> getReviewsByProduct(Long productId);

    List<RatingAnalysisDTO> getAverageRatings();
}