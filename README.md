Product Review Analyzer

A full-stack product review analysis platform built with Spring Boot, React (Vite), and MySQL.
It allows users to add products, submit reviews, analyze ratings, and visualize insights using charts.

The system is designed to demonstrate clean backend architecture, REST API design, and dynamic frontend updates.

What This Project Includes

Spring Boot REST APIs for products and reviews

Validation using Jakarta Validation

React UI with live refresh updates

MySQL persistence using Spring Data JPA

Rating analysis and visualization

Top-rated product detection

Cascade delete for product–review relationships

Architecture

Frontend: React (Vite)
Backend: Spring Boot (REST APIs)
Database: MySQL

The frontend communicates with the backend using HTTP REST APIs.
The backend stores and retrieves data from MySQL using JPA repositories.

Key Modules
1) Products

Purpose: Manage products that can receive reviews.

Features:

Add new products

List all products

Delete products

Automatically remove related reviews (cascade delete)

Compute average rating for each product

Endpoints:

POST /api/products
GET /api/products
GET /api/products/top-rated
DELETE /api/products/{id}

Product fields:

id
name
category
averageRating
2) Reviews

Purpose: Allow users to review products.

Features:

Add reviews for products

Retrieve rating analysis data

Validate rating values (1–5)

Store reviewer name and comments

Endpoints:

POST /api/reviews/{productId}
GET /api/reviews/rating-analysis

Review fields:

id
userName
rating
comment
product
3) Rating Analysis

Purpose: Provide statistical insights about product ratings.

Features:

Calculate average rating

Count total reviews

Identify maximum rating

Identify minimum rating

Endpoint:

GET /api/reviews/rating-analysis

Analysis response fields:

productName
averageRating
totalReviews
maxRating
minRating
4) Top Rated Products

Purpose: Identify the highest-rated products.

Feature:

Display Top 5 products based on average rating

Endpoint:

GET /api/products/top-rated
Backend Architecture
Entry Point
ProductReviewAnalyzerApplication.java

Starts the Spring Boot application.

Models

Product

id
name
category
reviews

Relationship:

@OneToMany(mappedBy = "product",
           cascade = CascadeType.ALL,
           orphanRemoval = true)

This ensures reviews are deleted automatically when a product is removed.

Review

id
userName
rating
comment
product
DTOs

DTOs separate API requests from database entities.

Product DTOs:

ProductRequestDTO
ProductResponseDTO

Review DTOs:

ReviewRequestDTO
ReviewResponseDTO

Analysis DTO:

RatingAnalysisDTO

Validation rules:

@NotBlank
@Min(1)
@Max(5)
Repository Layer

Uses Spring Data JPA.

ProductRepository
ReviewRepository

Both extend:

JpaRepository<Entity, ID>
Service Layer

Handles business logic.

ProductService:

addProduct
getAllProducts
getTopRatedProducts
deleteProduct

ReviewService:

addReview
getReviewsByProduct
getAverageRatings

Responsibilities:

Validate inputs

Ensure product exists before adding reviews

Compute average ratings

Controller Layer

ProductController

POST /api/products
GET /api/products
GET /api/products/top-rated
DELETE /api/products/{id}

ReviewController

POST /api/reviews/{productId}
GET /api/reviews/rating-analysis
Global Error Handling

Handled by:

GlobalExceptionHandler

Returns structured error responses for:

Validation errors → 400 Bad Request

Product not found → 404 Not Found

Frontend UI

The frontend is built with React + Vite and designed to update dynamically after every action.

Main screens:

Add Product

Add Review

Product List

Rating Analysis Table

Top Rated Products

Rating Chart Visualization

Frontend Structure
Entry Point
src/main.jsx

Renders the main application component.

<App />
API Client
src/services/api.js

Uses Axios with base URL:

http://localhost:8080/api
Main Components

AddProduct.jsx

Features:

Add product form

Client-side validation

Sends request to /products

AddReview.jsx

Features:

Select product

Submit rating (1–5)

Add comment

Sends request to /reviews/{productId}

ProductList.jsx

Features:

Display products

Delete product

Confirm before deletion

Refresh UI after changes

RatingAnalysis.jsx

Displays rating statistics in a table format.

TopRatedProducts.jsx

Displays the top 5 products based on rating.

RatingChart.jsx

Visualizes ratings using Recharts bar chart.

UI Refresh Mechanism

The application uses a central refresh system.

refreshKey
refreshAll()

Whenever data changes:

Add product

Add review

Delete product

All components automatically refresh.

This keeps:

Product list

Charts

Rating analysis

Top rated products

in sync.

Project Structure
ProductReviewAnalyzer
│
├── backend
│   ├── controller
│   ├── service
│   ├── repository
│   ├── model
│   ├── dto
│   └── exception
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── services
│   │   └── App.jsx
│
└── README.md
Running Locally
Backend
cd Product_review_Analyzer
mvn clean install
mvn spring-boot:run

Backend runs on:

http://localhost:8080
Frontend
cd product-review-frontend
npm install
npm run dev

Frontend runs on:

http://localhost:5173
Database Configuration

Configure MySQL in:

src/main/resources/application.properties

Example:

spring.datasource.url=jdbc:mysql://localhost:3306/product_review_db
spring.datasource.username=root
spring.datasource.password=yourpassword
Notes

MySQL must be running before starting the backend.

Ratings are restricted between 1 and 5.

Product deletion automatically removes related reviews using cascade delete.

refreshKey ensures live UI updates across all components.