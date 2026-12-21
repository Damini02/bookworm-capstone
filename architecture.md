# Architecture — AI Specialist Capstone: E-Commerce Bookstore

> Status: v1.0

---

## 1. High-Level Architecture

```
┌────────────────────────────────────────────────────────────┐
│                        Browser                             │
│                                                            │
│  React 18 + TypeScript + Tailwind CSS  (port 3000)        │
│  ┌────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  Pages /   │  │   Context /  │  │  API Service     │  │
│  │  Routes    │  │   State      │  │  (Axios)         │  │
│  └────────────┘  └──────────────┘  └────────┬─────────┘  │
└───────────────────────────────────────────── │ ────────────┘
                                               │  HTTP/JSON
                                               ▼
┌────────────────────────────────────────────────────────────┐
│          Spring Boot 3.x  (Java 17)  (port 8080)          │
│                                                            │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐  │
│  │ Controllers  │  │  Services    │  │ Repositories   │  │
│  │ (REST)       │◄─►  (Business  │◄─► (JPA / JPQL)  │  │
│  │              │  │   Logic)     │  │                │  │
│  └──────────────┘  └──────────────┘  └───────┬────────┘  │
│                                               │            │
│  Security: Spring Security + JWT              │            │
│  Validation: Jakarta Bean Validation          │            │
└───────────────────────────────────────────── │ ────────────┘
                                               │  JDBC
                                               ▼
┌────────────────────────────────────────────────────────────┐
│                  PostgreSQL 15+  (port 5432)               │
│                                                            │
│  Tables: users, addresses, categories, authors, books,     │
│          reviews, carts, cart_items, orders, order_items,  │
│          gift_points                                        │
└────────────────────────────────────────────────────────────┘
```

---

## 2. Frontend Architecture

### 2.1 Folder Structure

```
frontend/
├── public/
├── src/
│   ├── api/              # Axios instance + per-resource service files
│   │   ├── axiosInstance.ts
│   │   ├── authApi.ts
│   │   ├── bookApi.ts
│   │   ├── cartApi.ts
│   │   ├── orderApi.ts
│   │   └── userApi.ts
│   ├── components/       # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── BookCard.tsx
│   │   ├── CategoryBadge.tsx
│   │   ├── StarRating.tsx
│   │   ├── CartItemRow.tsx
│   │   └── ...
│   ├── context/          # React Context for global state
│   │   ├── AuthContext.tsx
│   │   └── CartContext.tsx
│   ├── hooks/            # Custom React hooks
│   │   ├── useAuth.ts
│   │   └── useCart.ts
│   ├── pages/            # One file per route
│   │   ├── LoginPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── CataloguePage.tsx
│   │   ├── BookDetailPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── PaymentPage.tsx
│   │   ├── OrderConfirmationPage.tsx
│   │   └── OrderHistoryPage.tsx
│   ├── types/            # Shared TypeScript interfaces
│   │   └── index.ts
│   ├── utils/            # Helpers (date calc, currency format)
│   │   └── helpers.ts
│   ├── App.tsx           # Router setup
│   ├── main.tsx
│   └── index.css         # Tailwind directives
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### 2.2 State Management

| Store           | Technology     | Responsibility                                |
|-----------------|----------------|-----------------------------------------------|
| Auth state      | React Context  | JWT token, current user, login/logout actions |
| Cart state      | React Context  | Cart items, totals, add/remove/update actions |
| Server state    | Axios + hooks  | Books, orders, addresses — fetched per page   |

### 2.3 Routing

```
/                        → HomePage          (public)
/login                   → LoginPage         (public)
/catalogue               → CataloguePage     (protected)
/books/:id               → BookDetailPage    (protected)
/cart                    → CartPage          (protected)
/checkout                → CheckoutPage      (protected)
/payment                 → PaymentPage       (protected)
/order-confirmation/:id  → OrderConfirmPage  (protected)
/orders                  → OrderHistoryPage  (protected)
```

---

## 3. Backend Architecture

### 3.1 Folder Structure

```
backend/
├── src/main/java/com/bookstore/
│   ├── BookstoreApplication.java
│   ├── config/
│   │   ├── SecurityConfig.java      # JWT filter + CORS
│   │   └── OpenApiConfig.java       # Swagger UI
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── BookController.java
│   │   ├── CategoryController.java
│   │   ├── CartController.java
│   │   ├── OrderController.java
│   │   └── UserController.java
│   ├── service/
│   │   ├── AuthService.java
│   │   ├── BookService.java
│   │   ├── CartService.java
│   │   ├── OrderService.java
│   │   └── UserService.java
│   ├── repository/
│   │   ├── UserRepository.java
│   │   ├── BookRepository.java
│   │   ├── CategoryRepository.java
│   │   ├── CartRepository.java
│   │   ├── OrderRepository.java
│   │   └── ReviewRepository.java
│   ├── entity/
│   │   ├── User.java
│   │   ├── Address.java
│   │   ├── Category.java
│   │   ├── Author.java
│   │   ├── Book.java
│   │   ├── Review.java
│   │   ├── Cart.java
│   │   ├── CartItem.java
│   │   ├── Order.java
│   │   ├── OrderItem.java
│   │   └── GiftPoints.java
│   ├── dto/
│   │   ├── request/
│   │   │   ├── LoginRequest.java
│   │   │   ├── RegisterRequest.java
│   │   │   ├── AddToCartRequest.java
│   │   │   ├── PlaceOrderRequest.java
│   │   │   └── PaymentRequest.java
│   │   └── response/
│   │       ├── AuthResponse.java
│   │       ├── BookResponse.java
│   │       ├── CartResponse.java
│   │       ├── OrderResponse.java
│   │       └── ErrorResponse.java
│   ├── security/
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthFilter.java
│   │   └── UserDetailsServiceImpl.java
│   └── exception/
│       ├── GlobalExceptionHandler.java
│       ├── ResourceNotFoundException.java
│       └── BusinessException.java
├── src/main/resources/
│   ├── application.properties
│   ├── db/migration/           # Flyway migrations
│   │   ├── V1__init_schema.sql
│   │   └── V2__seed_data.sql
├── src/test/java/com/bookstore/
│   ├── controller/
│   └── service/
└── pom.xml
```

### 3.2 API Groups

| Group        | Base Path        | Auth Required |
|--------------|------------------|---------------|
| Auth         | /api/auth        | No            |
| Books        | /api/books       | Yes           |
| Categories   | /api/categories  | Yes           |
| Cart         | /api/cart        | Yes           |
| Orders       | /api/orders      | Yes           |
| Users        | /api/users       | Yes           |
| Reviews      | /api/reviews     | Yes           |

### 3.3 Security Flow

```
Client Request
    │
    ▼
JwtAuthFilter.doFilterInternal()
    │  Extract Bearer token from Authorization header
    │  Validate signature + expiry (JwtTokenProvider)
    │  Load UserDetails from DB
    │  Set SecurityContext
    ▼
Controller method
    │  @PreAuthorize or method security
    ▼
Service layer  →  Repository  →  PostgreSQL
```

---

## 4. Database Schema (Entity-Relationship Summary)

```
users ─────────── addresses       (one-to-many)
users ─────────── gift_points     (one-to-one)
users ─────────── carts           (one-to-one)
users ─────────── orders          (one-to-many)
users ─────────── reviews         (one-to-many)

categories ─────── books          (one-to-many)
authors ───────── book_authors    (many-to-many via join table)
books ─────────── reviews         (one-to-many)
books ─────────── cart_items      (one-to-many)
books ─────────── order_items     (one-to-many)

carts ─────────── cart_items      (one-to-many)
orders ────────── order_items     (one-to-many)
orders ────────── addresses       (many-to-one, delivery address)
```

---

## 5. API ↔ Frontend Interaction Map

| User Action                   | Frontend Call                           | Backend Endpoint                        |
|-------------------------------|------------------------------------------|-----------------------------------------|
| Login                         | POST /api/auth/login                    | AuthController.login()                  |
| Load home / featured books    | GET /api/books?featured=true            | BookController.list()                   |
| Browse catalogue              | GET /api/books?category=&search=&sort=  | BookController.list()                   |
| View book detail              | GET /api/books/{id}                     | BookController.getById()                |
| Get related books             | GET /api/books/{id}/related             | BookController.getRelated()             |
| Add to cart                   | POST /api/cart/items                    | CartController.addItem()                |
| View cart                     | GET /api/cart                           | CartController.getCart()                |
| Update cart item qty          | PUT /api/cart/items/{itemId}            | CartController.updateItem()             |
| Remove cart item              | DELETE /api/cart/items/{itemId}         | CartController.removeItem()             |
| List user addresses           | GET /api/users/me/addresses             | UserController.getAddresses()           |
| Place order                   | POST /api/orders                        | OrderController.placeOrder()            |
| Simulate payment              | POST /api/orders/{id}/pay               | OrderController.pay()                   |
| Get order confirmation        | GET /api/orders/{id}                    | OrderController.getById()               |
| List order history            | GET /api/orders                         | OrderController.list()                  |
| Buy Again                     | POST /api/cart/buy-again/{orderId}      | CartController.buyAgain()               |
| Cancel order                  | PATCH /api/orders/{id}/cancel           | OrderController.cancel()                |
| Get gift points balance       | GET /api/users/me/gift-points           | UserController.getGiftPoints()          |

---

## 6. Key Design Decisions

1. **JWT stored in localStorage** — suitable for a local demo; not recommended for production without XSS mitigations.
2. **No real payment processing** — PaymentRequest DTOs accept card fields for UX realism but only a masked token (`****-****-****-1234`) is persisted.
3. **Flyway migrations** — schema versioning is handled by Flyway; `V1__init_schema.sql` creates tables, `V2__seed_data.sql` inserts demo records.
4. **Cart per user** — a single `carts` row per user; cart items reference it. No anonymous cart.
5. **Gift points** — stored as an integer representing available points; deducted atomically when an order is placed.
6. **Delivery date calculation** — computed in the frontend (order date + 5 business days); not stored in the DB.
7. **CORS** — backend allows `http://localhost:3000` only.
