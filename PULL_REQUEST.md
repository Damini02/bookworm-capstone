# Pull Request — Book Worm E-Commerce Bookstore

## Summary

Full-stack e-commerce bookstore built as part of the **AI Specialist Capstone** project using IBM Bob (Agentic IDE).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Tailwind CSS, Vite |
| Backend | Java 17, Spring Boot 3.2.5, Spring Security |
| Database | PostgreSQL 16, Flyway migrations |
| Auth | JWT + BCrypt |
| Tests | JUnit 5, Mockito, React Testing Library |
| API Docs | OpenAPI 3, Swagger UI |

## All 9 Screens Implemented

| # | Page | Route |
|---|------|-------|
| 1 | Login / Register | `/login` |
| 2 | Home | `/` |
| 3 | Book Catalogue | `/catalogue` |
| 4 | Book Details | `/books/:id` |
| 5 | Shopping Cart | `/cart` |
| 6 | Checkout | `/checkout` |
| 7 | Payment | `/payment` |
| 8 | Order Confirmation | `/order-confirmation/:id` |
| 9 | Order History | `/orders` |

## Key Features

- JWT authentication with BCrypt password hashing
- 30 books across 6 categories from PostgreSQL
- Search by title/author, filter by category, sort, pagination
- Shopping cart (add / update / remove items)
- Gift points: earn 1 pt per ₹10 spent, redeem at checkout (1 pt = ₹1)
- Simulated credit/debit card payment — always succeeds, no real card data stored
- 48-hour cancellation window enforced on both frontend and backend
- Buy Again — restores all items from a past order to cart
- OpenAPI 3 spec + Swagger UI at `/swagger-ui/index.html`
- 8 JUnit backend tests — all passing

## Demo Credentials

| Field | Value |
|-------|-------|
| Email | arjun@demo.com |
| Password | password123 |
| Gift Points | 350 pts |

## Sample Payment Card

| Field | Value |
|-------|-------|
| Card Number | 4242 4242 4242 4242 |
| Expiry | 12/27 |
| CVV | 123 |

## Run Locally

```bash
# Backend (port 8080)
cd backend
mvn spring-boot:run

# Frontend (port 3000)
cd frontend
npm run dev
```

See `README.md` for full setup instructions including PostgreSQL configuration.
