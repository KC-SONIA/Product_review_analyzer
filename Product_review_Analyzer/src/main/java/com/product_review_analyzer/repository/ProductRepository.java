package com.product_review_analyzer.repository;

import com.product_review_analyzer.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}