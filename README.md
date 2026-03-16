# ⭐ Product Review Analyzer

A **full-stack web application** built with **Spring Boot, React (Vite),
and MySQL** that allows users to add products, submit reviews, and
analyze product ratings using charts and statistics.

The project demonstrates **REST API development, frontend-backend
integration, data validation, and dynamic UI updates**.

------------------------------------------------------------------------

# 📌 Features

✔ Add new products\
✔ Submit reviews for products\
✔ Delete products with cascade review deletion\
✔ View rating analysis statistics\
✔ Display top-rated products\
✔ Visualize ratings using charts\
✔ Automatic UI refresh after data updates

------------------------------------------------------------------------

# 🛠 Tech Stack

## Backend

-   Java
-   Spring Boot
-   Spring Data JPA
-   MySQL
-   Maven

## Frontend

-   React
-   Vite
-   Axios
-   Recharts
-   React Toastify

------------------------------------------------------------------------

# 🏗 Architecture

    Frontend (React + Vite)
            │
            │ REST API
            ▼
    Backend (Spring Boot)
            │
            │ JPA Repositories
            ▼
    Database (MySQL)

The frontend communicates with the backend through **REST APIs**, and
the backend interacts with **MySQL using Spring Data JPA**.

------------------------------------------------------------------------

# 📦 Key Modules

## 1️⃣ Products

**Purpose:** Manage products that can receive reviews.

### Features

-   Add product
-   View all products
-   Delete product
-   Calculate average rating
-   Show top-rated products

### Endpoints

    POST /api/products
    GET /api/products
    GET /api/products/top-rated
    DELETE /api/products/{id}

------------------------------------------------------------------------

## 2️⃣ Reviews

**Purpose:** Allow users to review products.

### Features

-   Add reviews
-   Validate rating values (1--5)
-   Store username and comments

### Endpoints

    POST /api/reviews/{productId}
    GET /api/reviews/rating-analysis

------------------------------------------------------------------------

## 3️⃣ Rating Analysis

Provides statistics about product ratings.

Endpoint:

    GET /api/reviews/rating-analysis

Response fields:

    productName
    averageRating
    totalReviews
    maxRating
    minRating

------------------------------------------------------------------------

## 4️⃣ Top Rated Products

Displays the **top 5 highest rated products**.

Endpoint:

    GET /api/products/top-rated

------------------------------------------------------------------------

# ⚙ Backend Structure

    backend
    │
    ├── controller
    │   ├── ProductController
    │   └── ReviewController
    │
    ├── service
    │   ├── ProductService
    │   ├── ProductServiceImpl
    │   ├── ReviewService
    │   └── ReviewServiceImpl
    │
    ├── repository
    │   ├── ProductRepository
    │   └── ReviewRepository
    │
    ├── model
    │   ├── Product
    │   └── Review
    │
    ├── dto
    │   ├── ProductRequestDTO
    │   ├── ProductResponseDTO
    │   ├── ReviewRequestDTO
    │   ├── ReviewResponseDTO
    │   └── RatingAnalysisDTO
    │
    └── exception
        └── GlobalExceptionHandler

------------------------------------------------------------------------

# 🎨 Frontend Structure

    frontend
    │
    └── src
        │
        ├── components
        │   ├── AddProduct.jsx
        │   ├── AddReview.jsx
        │   ├── ProductList.jsx
        │   ├── RatingAnalysis.jsx
        │   ├── TopRatedProducts.jsx
        │   └── RatingChart.jsx
        │
        ├── services
        │   └── api.js
        │
        ├── App.jsx
        └── main.jsx

------------------------------------------------------------------------

# 🔄 UI Refresh Mechanism

Whenever a user:

-   Adds a product
-   Adds a review
-   Deletes a product

All components automatically refresh to keep:

-   Product list
-   Charts
-   Rating analysis
-   Top-rated products

**in sync.**

------------------------------------------------------------------------

# 🚀 Running the Project Locally

## Backend Setup

    cd Product_review_Analyzer
    mvn clean install
    mvn spring-boot:run

Backend runs on:

    http://localhost:8080

------------------------------------------------------------------------

## Frontend Setup

    cd product-review-frontend
    npm install
    npm run dev

Frontend runs on:

    http://localhost:5173

------------------------------------------------------------------------

# 🗄 Database Configuration

Configure MySQL inside:

    src/main/resources/application.properties

Example:

    spring.datasource.url=jdbc:mysql://localhost:3306/product_review_db
    spring.datasource.username=root
    spring.datasource.password=yourpassword
    spring.jpa.hibernate.ddl-auto=update

------------------------------------------------------------------------

# 📊 Example Use Case

1.  Add a product\
2.  Submit reviews for the product\
3.  System calculates average rating\
4.  Rating analysis table updates\
5.  Charts display rating insights\
6.  Top-rated products are automatically identified

------------------------------------------------------------------------

# 📌 Future Improvements

-   User authentication
-   Edit reviews
-   Pagination for products
-   Product search and filtering
