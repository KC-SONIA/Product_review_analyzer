package com.product_review_analyzer.repository;

import com.product_review_analyzer.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReviewRepository extends JpaRepository<Review, Long> {
}