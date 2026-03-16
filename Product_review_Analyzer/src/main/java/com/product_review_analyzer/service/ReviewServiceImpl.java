package com.product_review_analyzer.service;

import com.product_review_analyzer.dtos.RatingAnalysisDTO;
import com.product_review_analyzer.dtos.ReviewRequestDTO;
import com.product_review_analyzer.dtos.ReviewResponseDTO;
import com.product_review_analyzer.model.Product;
import com.product_review_analyzer.model.Review;
import com.product_review_analyzer.repository.ProductRepository;
import com.product_review_analyzer.repository.ReviewRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.DoubleSummaryStatistics;

@Service
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;

    public ReviewServiceImpl(ReviewRepository reviewRepository,
                             ProductRepository productRepository) {
        this.reviewRepository = reviewRepository;
        this.productRepository = productRepository;
    }

    @Override
    public ReviewResponseDTO addReview(Long productId, ReviewRequestDTO dto) {

        if (dto == null || dto.getUserName() == null || dto.getUserName().isBlank() || dto.getRating() == null) {
            throw new IllegalArgumentException("Review user name and rating are required");
        }

        if (dto.getRating() < 1 || dto.getRating() > 5) {
            throw new IllegalArgumentException("Rating must be between 1 and 5");
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Review review = new Review();
        review.setUserName(dto.getUserName().trim());
        review.setRating(dto.getRating());
        review.setComment(dto.getComment());
        review.setProduct(product);

        Review savedReview = reviewRepository.save(review);

        ReviewResponseDTO response = new ReviewResponseDTO();
        response.setId(savedReview.getId());
        response.setUserName(savedReview.getUserName());
        response.setRating(savedReview.getRating());
        response.setComment(savedReview.getComment());

        return response;
    }

    @Override
    public List<ReviewResponseDTO> getReviewsByProduct(Long productId) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        return product.getReviews()
                .stream()
                .map(review -> {
                    ReviewResponseDTO dto = new ReviewResponseDTO();
                    dto.setId(review.getId());
                    dto.setUserName(review.getUserName());
                    dto.setRating(review.getRating());
                    dto.setComment(review.getComment());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    public List<RatingAnalysisDTO> getAverageRatings() {

        Map<String, DoubleSummaryStatistics> stats =
                reviewRepository.findAll()
                        .stream()
                        .collect(Collectors.groupingBy(
                                r -> r.getProduct().getName(),
                                Collectors.summarizingDouble(Review::getRating)
                        ));

        return stats.entrySet()
                .stream()
                .map(entry -> {
                    RatingAnalysisDTO dto = new RatingAnalysisDTO();
                    dto.setProductName(entry.getKey());
                    dto.setAverageRating(entry.getValue().getAverage());
                    dto.setTotalReviews(entry.getValue().getCount());
                    dto.setMaxRating(entry.getValue().getMax());
                    dto.setMinRating(entry.getValue().getMin());
                    return dto;
                })
                .collect(Collectors.toList());
    }
}