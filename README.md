# Book Worm — E-Commerce Bookstore

> AI Specialist Capstone Project — Full-stack e-commerce bookstore built with React, Spring Boot, and PostgreSQL.

---

## Table of Contents
1. [Prerequisites](#1-prerequisites)
2. [Project Structure](#2-project-structure)
3. [Database Setup](#3-database-setup)
4. [Backend Setup & Run](#4-backend-setup--run)
5. [Frontend Setup & Run](#5-frontend-setup--run)
6. [Running Tests](#6-running-tests)
7. [Demo Credentials](#7-demo-credentials)
8. [Application Walkthrough](#8-application-walkthrough)
9. [API Documentation](#9-api-documentation)
10. [Environment Variables](#10-environment-variables)

---

## 1. Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Java JDK | 17+ | https://adoptium.net |
| Maven | 3.9+ | https://maven.apache.org/download.cgi |
| Node.js | 20+ | https://nodejs.org |
| PostgreSQL | 15+ | https://www.postgresql.org/download |

---

## 2. Project Structure

```
capstone_project/
├── requirements.md        ← Functional requirements
├── architecture.md        ← Architecture decision record
├── openapi.yaml           ← OpenAPI 3.0 specification
├── README.md
├── backend/               ← Spring Boot 3 (Java 17, Maven)
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/bookstore/   ← Controllers, services, entities
│       └── main/resources/
│           ├── application.properties
│           └── db/migration/          ← Flyway migrations + seed data
└── frontend/              ← React 18 + TypeScript + Tailwind CSS
    ├── package.json
    └── src/
        ├── pages/         ← 9 page components
        ├── components/    ← BookCard, Navbar, CartItemRow, etc.
        ├── api/           ← Axios API service files
        └── context/       ← Auth & Cart React contexts
```

---

## 3. Database Setup

### 3.1 Install PostgreSQL

Download from https://www.postgresql.org/download for your OS and install with default settings.

### 3.2 Create database and user

Open **psql** (or pgAdmin) and run:

```sql
CREATE USER bookstore_user WITH PASSWORD 'bookstore_pass';
CREATE DATABASE bookstore OWNER bookstore_user;
GRANT ALL PRIVILEGES ON DATABASE bookstore TO bookstore_user;
```

> The migrations in `V1__init_schema.sql` and `V2__seed_data.sql` are applied automatically by Flyway when the backend starts for the first time.

---

## 4. Backend Setup & Run

### 4.1 Navigate to backend directory

```bash
cd capstone_project/backend
```

### 4.2 Configure environment (optional)

The defaults in `application.properties` match the values used in Step 3.2. If you used different values, set environment variables:

```bash
# Windows (PowerShell)
$env:DB_USER = "bookstore_user"
$env:DB_PASSWORD = "bookstore_pass"
$env:DB_NAME = "bookstore"
$env:JWT_SECRET = "your-32-char-minimum-secret-key-here"
```

```bash
# macOS / Linux
export DB_USER=bookstore_user
export DB_PASSWORD=bookstore_pass
export DB_NAME=bookstore
export JWT_SECRET=your-32-char-minimum-secret-key-here
```

### 4.3 Build and run

```bash
# Build (downloads dependencies)
mvn clean install -DskipTests

# Run
mvn spring-boot:run
```

The backend starts at **http://localhost:8080**.

Flyway automatically runs migrations on first startup:
- `V1__init_schema.sql` — creates all tables
- `V2__seed_data.sql` — inserts 30 books, 5 users, 15 orders, 40 reviews, etc.

### 4.4 Verify

```bash
curl http://localhost:8080/api/categories
# Should return JSON array of 6 categories
```

---

## 5. Frontend Setup & Run

### 5.1 Navigate to frontend directory

```bash
cd capstone_project/frontend
```

### 5.2 Install dependencies

```bash
npm install
```

### 5.3 Run development server

```bash
npm run dev
```

The frontend starts at **http://localhost:3000** and proxies all `/api` requests to the backend at port 8080.

> **Both backend and frontend must be running simultaneously.**

---

## 6. Running Tests

### Backend tests (JUnit + Mockito)

```bash
cd capstone_project/backend
mvn test
```

Tests cover:
- `AuthServiceTest` — login, registration, duplicate email validation
- `OrderServiceTest` — cancellation window, access control
- `CartServiceTest` — add new item, increment existing item quantity

### Frontend tests (Vitest + React Testing Library)

```bash
cd capstone_project/frontend
npm test
```

Tests cover:
- `helpers.test.ts` — formatPrice, isCancellable, maskCard, addBusinessDays
- `BookCard.test.tsx` — rendering title, price, featured badge, add-to-cart button

---

## 7. Demo Credentials

All five demo accounts share the same password:

| Name           | Email               | Password      | Gift Points |
|----------------|---------------------|---------------|-------------|
| Arjun Sharma   | arjun@demo.com      | password123   | 350         |
| Priya Patel    | priya@demo.com      | password123   | 120         |
| Rahul Verma    | rahul@demo.com      | password123   | 0           |
| Sneha Iyer     | sneha@demo.com      | password123   | 75          |
| Vikram Nair    | vikram@demo.com     | password123   | 500         |

---

## 8. Application Walkthrough

| Step | Action | URL |
|------|--------|-----|
| 1 | Login with demo credentials | /login |
| 2 | Explore featured books on the home page | / |
| 3 | Browse by category or search | /catalogue |
| 4 | Click a book to view details, reviews, related books | /books/:id |
| 5 | Add to cart (book detail or catalogue) | — |
| 6 | Review cart, adjust quantities | /cart |
| 7 | Proceed to checkout, select address, redeem gift points | /checkout |
| 8 | Enter sample card details and pay | /payment |
| 9 | View order confirmation with delivery estimate | /order-confirmation/:id |
| 10 | View all past orders | /orders |
| 11 | Click "Buy Again" on any past order | /orders → /cart |
| 12 | Cancel a recent order (within 48 hours) | /orders |

### Sample payment card (any values work — simulated)

```
Card Number : 4242 4242 4242 4242
Expiry      : 12/27
CVV         : 123
Name        : Any name
```

---

## 9. API Documentation

Once the backend is running, Swagger UI is available at:

**http://localhost:8080/swagger-ui.html**

The raw OpenAPI spec is at:

**http://localhost:8080/api-docs**

The static spec file is at [`openapi.yaml`](openapi.yaml).

---

## 10. Environment Variables

| Variable      | Default value                                              | Description              |
|---------------|------------------------------------------------------------|--------------------------|
| `DB_NAME`     | `bookstore`                                                | PostgreSQL database name |
| `DB_USER`     | `bookstore_user`                                           | Database username        |
| `DB_PASSWORD` | `bookstore_pass`                                           | Database password        |
| `JWT_SECRET`  | `capstone-bookstore-super-secret-key-must-be-at-least-32-chars` | JWT signing secret  |

> In production, always set `JWT_SECRET` to a strong random value via your environment and never commit it to version control.

---

## GitHub PR Instructions

```bash
# 1. Initialise git (if not done)
git init
git remote add origin https://github.com/<your-username>/capstone-bookstore.git

# 2. Create feature branch
git checkout -b feature/bookstore-implementation

# 3. Stage and commit
git add .
git commit -m "feat: implement full-stack e-commerce bookstore (Capstone)"

# 4. Push and open PR
git push origin feature/bookstore-implementation
```

---

## Tech Stack Summary

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18, TypeScript 5, Tailwind CSS 3  |
| Backend    | Java 17, Spring Boot 3.2, Spring Security |
| Database   | PostgreSQL 15, Flyway migrations        |
| Auth       | JWT (jjwt 0.12.6), BCrypt passwords     |
| API Docs   | SpringDoc OpenAPI (Swagger UI)          |
| Testing    | JUnit 5, Mockito, Vitest, RTL           |
| Build      | Maven 3.9, Vite 5                       |
