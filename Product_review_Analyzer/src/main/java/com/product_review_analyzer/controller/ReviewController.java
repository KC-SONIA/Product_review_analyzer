package com.product_review_analyzer.controller;
import com.product_review_analyzer.dtos.ReviewRequestDTO;
import com.product_review_analyzer.dtos.RatingAnalysisDTO;
import com.product_review_analyzer.dtos.ReviewResponseDTO;
import com.product_review_analyzer.model.Review;
import com.product_review_analyzer.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.DoubleSummaryStatistics;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:5173")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping("/{productId}")
    public ReviewResponseDTO addReview(@PathVariable Long productId,
                                       @Valid @RequestBody ReviewRequestDTO dto) {

        return reviewService.addReview(productId, dto);
    }

    @GetMapping("/rating-analysis")
    public List<RatingAnalysisDTO> getRatingAnalysis() {

        return reviewService.getAverageRatings();
    }
}