# File Details — Book Worm E-Commerce Bookstore

> Every file in this project, what it does, and why it exists.  
> Total: **~80 source files** across frontend, backend, database, and docs.

---

## Project Root

| File | Purpose |
|------|---------|
| `requirements.md` | Full functional & non-functional requirements derived from the capstone presentation (slides 1–12). Covers all 9 pages, customer journeys, security rules, seed data, demo credentials, and completion checklist. |
| `architecture.md` | System architecture documentation — frontend/backend/DB layers, component diagram, API interaction patterns, JWT flow, and deployment instructions. |
| `openapi.yaml` | OpenAPI 3.0 specification for all REST endpoints. Documents every request/response schema, authentication headers, and error codes. Used as the contract between frontend and backend. |
| `README.md` | Installation and run guide. Covers prerequisites, PostgreSQL setup, backend startup (`mvn spring-boot:run`), frontend startup (`npm run dev`), demo credentials, and testing instructions. |
| `file-details.md` | *(This file)* — Catalogue of every file in the project with a description of its role. |

---

## Frontend

### Root Config Files (`frontend/`)

| File | Purpose |
|------|---------|
| `frontend/package.json` | npm project manifest. Lists all dependencies: React 18, React Router 6, Axios, Tailwind CSS, Vite, TypeScript, Vitest, React Testing Library. Also defines `dev`, `build`, `test` scripts. |
| `frontend/index.html` | HTML entry point. Contains the `<div id="root">` mount point and loads `src/main.tsx`. Browser tab title is "Book Worm — E-Commerce Bookstore". |
| `frontend/vite.config.ts` | Vite build tool configuration. Enables React plugin, sets up proxy for `/api` → `http://localhost:8080` so the frontend can call the backend without CORS issues in development. |
| `frontend/tailwind.config.ts` | Tailwind CSS configuration. Defines the dark-theme design tokens: `dark-900` (#0f1117 background), `dark-700`/`dark-600` (card surfaces), `accent-500` (#e94560 red), `gold` (star ratings). |
| `frontend/tsconfig.json` | TypeScript compiler options for the app source. Enables strict mode, JSX support, path aliases. |
| `frontend/tsconfig.node.json` | TypeScript config specifically for Vite config files (runs in Node, not browser). |
| `frontend/vitest.config.ts` | Vitest test runner configuration. Sets up jsdom environment and imports `src/test/setup.ts` before every test file. |
| `frontend/.env.example` | Example environment variables file. Documents `VITE_API_BASE_URL`. Never committed with real values. |

---

### Entry Point

| File | Purpose |
|------|---------|
| `frontend/src/main.tsx` | React application bootstrap. Mounts `<App />` into `#root`, wraps it with `BrowserRouter`, `AuthProvider`, and `CartProvider` context providers. |
| `frontend/src/App.tsx` | Root component. Defines all React Router routes (9 pages). Wraps authenticated routes with a guard that redirects unauthenticated users to `/login`. Renders `<Navbar />` on every page except login. |
| `frontend/src/index.css` | Global CSS. Imports Tailwind base/components/utilities. Defines reusable utility classes: `.card`, `.btn-primary`, `.btn-secondary`, `.input-field`, `.badge`. Sets dark background (`#0f1117`) as the app default. |

---

### Types (`frontend/src/types/`)

| File | Purpose |
|------|---------|
| `frontend/src/types/index.ts` | All shared TypeScript interfaces used across the app: `User`, `AuthResponse`, `Book`, `BookPage`, `Category`, `Author`, `Review`, `CartItem`, `Cart`, `Address`, `OrderItem`, `Order`, `GiftPoints`. Single source of truth for data shapes. |

---

### Utils (`frontend/src/utils/`)

| File | Purpose |
|------|---------|
| `frontend/src/utils/helpers.ts` | Pure utility functions: `formatPrice(n)` formats numbers as `₹499`, `maskCard(digits)` converts a 16-digit card string to `**** **** **** 4242`, `formatDate(str)` formats ISO dates for display, `canCancelOrder(createdAt)` returns true if the order was placed within the last 48 hours. |

---

### API Layer (`frontend/src/api/`)

| File | Purpose |
|------|---------|
| `frontend/src/api/axiosInstance.ts` | Configured Axios instance. Base URL points to `/api`. Attaches the JWT token from `localStorage` to every request via a request interceptor. Handles 401 responses by clearing the token and redirecting to `/login`. |
| `frontend/src/api/authApi.ts` | Auth API calls: `login(email, password)` → POST `/api/auth/login`, `register(name, email, password)` → POST `/api/auth/register`. Returns `AuthResponse` with JWT token and user info. |
| `frontend/src/api/bookApi.ts` | Book API calls: `listBooks(params)` → GET `/api/books` (with search, categoryId, sort, page, size, featured query params), `getBook(id)` → GET `/api/books/:id`. |
| `frontend/src/api/cartApi.ts` | Cart API calls: `getCart()` → GET `/api/cart`, `addItem(bookId, qty)` → POST `/api/cart/items`, `updateItem(itemId, qty)` → PUT `/api/cart/items/:id`, `removeItem(itemId)` → DELETE `/api/cart/items/:id`, `clearCart()` → DELETE `/api/cart`. |
| `frontend/src/api/orderApi.ts` | Order API calls: `placeOrder(addressId, giftPoints)` → POST `/api/orders`, `payOrder(orderId, cardHolder, cardMasked, method)` → POST `/api/orders/:id/pay`, `getOrder(id)` → GET `/api/orders/:id`, `listOrders()` → GET `/api/orders`, `cancelOrder(id)` → PUT `/api/orders/:id/cancel`, `buyAgain(id)` → POST `/api/orders/:id/buy-again`. |
| `frontend/src/api/userApi.ts` | User API calls: `getAddresses()` → GET `/api/users/me/addresses`, `addAddress(data)` → POST `/api/users/me/addresses`, `getCategories()` → GET `/api/categories`, `getGiftPoints()` → GET `/api/users/me/gift-points`. |

---

### Context (`frontend/src/context/`)

| File | Purpose |
|------|---------|
| `frontend/src/context/AuthContext.tsx` | React Context for authentication state. Stores `user` (name, email, userId), `token`, and `isAuthenticated`. Provides `login(authResponse)` and `logout()` actions. Persists token to `localStorage` so the session survives page refresh. |
| `frontend/src/context/CartContext.tsx` | React Context for shopping cart state. Stores `items`, `totalItems`, `totalPrice`. Provides `addItem(bookId)`, `removeItem(itemId)`, `updateItem(itemId, qty)`, `clearCart()`, `refreshCart()` actions. Fetches cart from backend on login. |

---

### Components (`frontend/src/components/`)

| File | Purpose |
|------|---------|
| `frontend/src/components/Navbar.tsx` | Top navigation bar. Shows "Book Worm" logo/branding with red icon. Authenticated: shows My Orders link, cart icon with item count badge, user avatar with dropdown (My Orders, Catalogue, Sign Out). Unauthenticated: shows Sign In button. Sticky at top (z-50). |
| `frontend/src/components/BookCard.tsx` | Reusable book card component. Accepts a `layout` prop: **`"list"`** renders a horizontal card (cover image left, title + author links + description + genre tag + delivery date + Add to Cart button on the right — matches the wireframe); **`"grid"`** renders a compact vertical card for the Bestsellers grid on Home. |
| `frontend/src/components/CartItemRow.tsx` | Single row in the shopping cart. Shows book cover, title, author, unit price. Has quantity increment/decrement buttons and a remove (×) button. Displays row subtotal. |
| `frontend/src/components/StarRating.tsx` | Displays a 1–5 star rating using filled/half/empty ★ symbols. Accepts `rating` (number) and optional `size` (`"sm"` or `"md"`). Used on BookCard and BookDetailPage. |

---

### Pages (`frontend/src/pages/`)

| File | Route | Purpose |
|------|-------|---------|
| `frontend/src/pages/LoginPage.tsx` | `/login` | Split-panel login/register screen. Left panel shows Book Worm branding and category pills. Right panel has tab switcher (Sign In / Register), email + password form, error display, demo credentials box. On success saves JWT and redirects to `/`. |
| `frontend/src/pages/HomePage.tsx` | `/` | Home/landing page. Hero banner with stats (30+ books, 15 authors, 6 genres). "Shop by Category" icon grid. Three book sections: **Recommended for You** (top-rated featured, horizontal list), **Bestsellers this Month** (top-rated, grid), **New Launches** (newest, horizontal list). |
| `frontend/src/pages/CataloguePage.tsx` | `/catalogue` | Full book catalogue. Left sidebar lists all categories — clicking one filters the results. Top bar has search input, mobile category dropdown, sort selector, book count, and Clear button. Books displayed as horizontal list cards. Prev/Next pagination. |
| `frontend/src/pages/BookDetailPage.tsx` | `/books/:id` | Full book detail view. Shows cover image, title, authors, category, price, star rating, description, ISBN, language, pages, published year, stock. Add to Cart button. Reviews section with star ratings and comments. Related books grid (same category). |
| `frontend/src/pages/CartPage.tsx` | `/cart` | Shopping cart. Lists all cart items via `CartItemRow`. Shows subtotal, item count. "Proceed to Checkout" button (requires login). Empty state with "Browse Catalogue" link. |
| `frontend/src/pages/CheckoutPage.tsx` | `/checkout` | Checkout page. Shows saved delivery addresses — user selects one. Displays gift points balance with a slider/input to redeem points (1 pt = ₹1 off). Shows order total after discount. "Place Order" button posts to backend and navigates to `/payment?orderId=X`. |
| `frontend/src/pages/PaymentPage.tsx` | `/payment?orderId=X` | Payment simulation screen. Shows a visual card preview that updates as the user types. Fields: Card Holder Name, Card Number (auto-formatted `4242 4242 4242 4242`), Expiry (MM/YY), CVV. Toggle between Credit / Debit card. Validates format then calls pay API. Always succeeds → redirects to `/order-confirmation/:id`. |
| `frontend/src/pages/OrderConfirmationPage.tsx` | `/order-confirmation/:id` | Success screen shown after payment. Displays order ID, all items purchased, total amount, delivery address, estimated delivery date, and gift points earned. "Continue Shopping" and "View Order History" buttons. |
| `frontend/src/pages/OrderHistoryPage.tsx` | `/orders` | Lists all past orders newest-first. Each order shows status badge (colour-coded), items, total, date. **Buy Again** button re-adds all items to cart. **Cancel** button (visible only within 48 hours) calls cancel API and refunds gift points. |

---

### Tests (`frontend/src/test/`)

| File | Purpose |
|------|---------|
| `frontend/src/test/setup.ts` | Vitest setup file. Imports `@testing-library/jest-dom` to add custom DOM matchers (`toBeInTheDocument`, `toHaveTextContent`, etc.) to all tests. |
| `frontend/src/test/BookCard.test.tsx` | Unit tests for the `BookCard` component. Tests: renders book title, renders price formatted as ₹, shows "Add to Cart" button, calls `onAddToCart` with correct bookId on click, shows Featured badge when `book.featured = true`. |
| `frontend/src/test/helpers.test.ts` | Unit tests for utility functions in `helpers.ts`. Tests: `formatPrice` formats correctly, `maskCard` masks all but last 4 digits, `canCancelOrder` returns true within 48h and false after. |

---

## Backend

### Entry Point (`backend/src/main/java/com/bookstore/`)

| File | Purpose |
|------|---------|
| `BookstoreApplication.java` | Spring Boot main class. `@SpringBootApplication` entry point. Starts embedded Tomcat on port 8080. |

---

### Configuration (`config/`)

| File | Purpose |
|------|---------|
| `config/SecurityConfig.java` | Spring Security configuration. Disables CSRF (REST API). Marks `/api/auth/**` and `GET /api/books/**` and `GET /api/categories` as public. All other endpoints require a valid JWT. Registers the `JwtAuthFilter` in the filter chain. |
| `config/OpenApiConfig.java` | Springdoc OpenAPI configuration. Adds a `BearerAuth` security scheme so Swagger UI shows an "Authorize" button for JWT tokens. Sets API title to "Book Worm API". |

---

### Controllers (`controller/`)

| File | Endpoints | Purpose |
|------|-----------|---------|
| `controller/AuthController.java` | `POST /api/auth/login`  `POST /api/auth/register` | Handles user login and registration. Delegates to `AuthService`. Returns `AuthResponse` with JWT token, userId, name, email. |
| `controller/BookController.java` | `GET /api/books`  `GET /api/books/:id` | Lists books with optional search, categoryId, sort, page, size, featured filters. Returns paginated `BookResponse`. Single book returns full details including authors. |
| `controller/CategoryController.java` | `GET /api/categories` | Returns the list of all 6 book categories. Public endpoint (no auth required). |
| `controller/CartController.java` | `GET /api/cart`  `POST /api/cart/items`  `PUT /api/cart/items/:id`  `DELETE /api/cart/items/:id`  `DELETE /api/cart` | Full CRUD for the authenticated user's cart. Extracts userId from JWT principal. |
| `controller/OrderController.java` | `POST /api/orders`  `GET /api/orders`  `GET /api/orders/:id`  `POST /api/orders/:id/pay`  `PUT /api/orders/:id/cancel`  `POST /api/orders/:id/buy-again` | Places orders, processes simulated payment, lists order history, cancels orders (within 48h), and Buy Again (re-adds all items to cart). |
| `controller/ReviewController.java` | `GET /api/books/:id/reviews`  `POST /api/books/:id/reviews` | Lists reviews for a book and allows an authenticated user to post a new review with a 1–5 star rating. |
| `controller/UserController.java` | `GET /api/users/me/addresses`  `POST /api/users/me/addresses`  `GET /api/users/me/gift-points` | Returns the logged-in user's saved delivery addresses, allows adding a new address, and returns the current gift points balance. |

---

### Services (`service/`)

| File | Purpose |
|------|---------|
| `service/AuthService.java` | Business logic for login and registration. Validates credentials using BCryptPasswordEncoder. Generates JWT using `JwtTokenProvider`. Throws `BusinessException` on bad credentials. Creates a default `GiftPoints` record for new users. |
| `service/BookService.java` | Business logic for book queries. Builds dynamic queries using Spring Data derived methods (`findByTitleContainingIgnoreCase`, `findByCategoryId`, etc.) to avoid JPQL `LOWER()` on bytea Hibernate bug. Handles pagination and sorting. Maps `Book` entities to `BookResponse` DTOs including author names, average rating, and review count. |
| `service/CartService.java` | Manages the shopping cart. `getOrCreateCart()` fetches the user's cart from DB (or creates a new one) using a proper `userRepository.findById()` lookup — avoiding the detached entity bug. Handles add/update/remove item logic and recalculates totals. |
| `service/OrderService.java` | Orchestrates the full order lifecycle. `placeOrder()` fetches the full `User` entity from DB, verifies the cart is not empty, creates `Order` and `OrderItem` records, deducts gift points, and clears the cart. `payOrder()` marks the order CONFIRMED and awards new gift points (1 per ₹10 spent). `cancelOrder()` enforces 48-hour window and refunds gift points. `buyAgain()` re-adds all items from a past order to the current cart. |
| `service/ReviewService.java` | Lists reviews for a book and creates new reviews. Prevents duplicate reviews from the same user on the same book. |
| `service/UserService.java` | Manages user addresses (list and add) and returns gift points balance. |

---

### Entities (`entity/`)

| File | DB Table | Purpose |
|------|----------|---------|
| `entity/User.java` | `users` | id, name, email, password_hash, created_at. `@OneToMany` to addresses, orders, cart, reviews. |
| `entity/Category.java` | `categories` | id, name, description. `@OneToMany` to books. |
| `entity/Author.java` | `authors` | id, name, bio. `@ManyToMany` to books via `book_authors` join table. |
| `entity/Book.java` | `books` | id, title, description, isbn, price, cover_image_url, language, pages, published_year, stock, featured, category_id. `@ManyToMany` authors. `@OneToMany` reviews. |
| `entity/Review.java` | `reviews` | id, rating (1–5), comment, created_at, book_id, user_id. |
| `entity/Cart.java` | `carts` | id, user_id. `@OneToMany` cart_items (cascade ALL). |
| `entity/CartItem.java` | `cart_items` | id, cart_id, book_id, quantity, unit_price. |
| `entity/Address.java` | `addresses` | id, user_id, label, recipient_name, street, city, state, postal_code, country, phone. |
| `entity/Order.java` | `orders` | id, user_id, address_id, status (enum), total_amount, gift_points_used, payment_method, card_masked, created_at. `@OneToMany` order_items. `@Builder.Default` on items list to prevent NPE with Lombok builder. |
| `entity/OrderItem.java` | `order_items` | id, order_id, book_id, quantity, unit_price. |
| `entity/GiftPoints.java` | `gift_points` | id, user_id, balance, lifetime_earned. One record per user. |

---

### DTOs (`dto/`)

**Request DTOs** — data received from the client:

| File | Used By | Fields |
|------|---------|--------|
| `dto/request/LoginRequest.java` | `AuthController` | email, password |
| `dto/request/RegisterRequest.java` | `AuthController` | name, email, password (min 6 chars) |
| `dto/request/AddToCartRequest.java` | `CartController` | bookId, quantity (default 1) |
| `dto/request/UpdateCartItemRequest.java` | `CartController` | quantity |
| `dto/request/PlaceOrderRequest.java` | `OrderController` | addressId, giftPointsToRedeem |
| `dto/request/PaymentRequest.java` | `OrderController` | cardHolderName, cardNumberMasked, paymentMethod |
| `dto/request/ReviewRequest.java` | `ReviewController` | rating (1–5), comment |
| `dto/request/AddressRequest.java` | `UserController` | label, recipientName, street, city, state, postalCode, country, phone |

**Response DTOs** — data returned to the client:

| File | Purpose |
|------|---------|
| `dto/response/AuthResponse.java` | token, userId, name, email — returned after login/register |
| `dto/response/BookResponse.java` | Full book data including authorNames (list), categoryName, averageRating, reviewCount — flattened for frontend consumption |
| `dto/response/CartResponse.java` | Nested cart with items (each containing BookResponse), totalItems, totalPrice |
| `dto/response/OrderResponse.java` | Full order with items, delivery address, status, totals, payment info, createdAt |
| `dto/response/ErrorResponse.java` | Standard error envelope: status code, error name, message, timestamp |

---

### Repositories (`repository/`)

| File | Purpose |
|------|---------|
| `repository/UserRepository.java` | `findByEmail(String email)` — used by auth and security. |
| `repository/BookRepository.java` | `findByTitleContainingIgnoreCase()`, `findByCategoryId()`, `findByFeatured()`, plus combined Spring Data page queries. Avoids raw JPQL to prevent Hibernate 6 `LOWER(bytea)` PostgreSQL error. |
| `repository/CategoryRepository.java` | Standard `JpaRepository<Category, Long>` — `findAll()` for category list. |
| `repository/CartRepository.java` | `findByUserId(Long userId)` — fetches the cart for the current user. |
| `repository/AddressRepository.java` | `findByUserId(Long userId)` — returns all saved addresses for a user. |
| `repository/OrderRepository.java` | `findByUserIdOrderByCreatedAtDesc()` — order history newest first. |
| `repository/ReviewRepository.java` | `findByBookId()`, `existsByBookIdAndUserId()` — prevents duplicate reviews. |
| `repository/GiftPointsRepository.java` | `findByUserId(Long userId)` — one record per user. |

---

### Security (`security/`)

| File | Purpose |
|------|---------|
| `security/JwtTokenProvider.java` | Generates and validates JWT tokens. Uses HMAC-SHA384 algorithm with a secret key from `application.properties`. Tokens expire after 24 hours. Extracts username (email) from token claims. |
| `security/JwtAuthFilter.java` | `OncePerRequestFilter` that runs before every HTTP request. Reads the `Authorization: Bearer <token>` header, validates the token, and sets the `SecurityContext` with the authenticated user. |
| `security/UserDetailsServiceImpl.java` | Implements Spring Security's `UserDetailsService`. Loads a `User` by email from `UserRepository` and wraps it in a `UserDetails` object for Spring Security's authentication machinery. |

---

### Exception Handling (`exception/`)

| File | Purpose |
|------|---------|
| `exception/ResourceNotFoundException.java` | Thrown when an entity (book, order, address) is not found. Maps to HTTP 404. |
| `exception/BusinessException.java` | Thrown for business rule violations (e.g., empty cart on checkout, cancellation past 48h, insufficient gift points). Maps to HTTP 400. |
| `exception/GlobalExceptionHandler.java` | `@RestControllerAdvice` that catches all exceptions. Maps `ResourceNotFoundException` → 404, `BusinessException` → 400, validation errors → 400, all others → 500. Logs unexpected exceptions via SLF4J. Returns standard `ErrorResponse` JSON. |

---

### Database Migrations (`resources/db/migration/`)

| File | Purpose |
|------|---------|
| `V1__init_schema.sql` | Creates all 11 database tables: `users`, `categories`, `authors`, `books`, `book_authors`, `reviews`, `carts`, `cart_items`, `addresses`, `orders`, `order_items`, `gift_points`. Defines all foreign keys, indexes, and constraints. Flyway runs this automatically on first startup. |
| `V2__seed_data.sql` | Inserts all demo data: 6 categories, 15 authors, 30 books (with real cover image URLs), 5 users (BCrypt-hashed passwords), 8 addresses, 15 orders with items, 40 reviews, 5 gift_points records with different balances. |

### Application Config

| File | Purpose |
|------|---------|
| `resources/application.properties` | Spring Boot configuration. PostgreSQL datasource URL, username, password (read from environment variables with defaults for local dev). Flyway enabled, `ddl-auto=none` (Flyway owns schema). JWT secret and expiry. Server port 8080. |

---

### Backend Tests (`src/test/`)

| File | Tests |
|------|-------|
| `service/AuthServiceTest.java` | Tests `AuthService`: successful login returns token, login with wrong password throws `BusinessException`, register creates user and gift points record, duplicate email registration throws `BusinessException`. Uses Mockito mocks for `UserRepository`, `BCryptPasswordEncoder`, `JwtTokenProvider`. |
| `service/CartServiceTest.java` | Tests `CartService`: add item creates cart if none exists, add same book increments quantity, remove item deletes it, cart total is calculated correctly. |
| `service/OrderServiceTest.java` | Tests `OrderService`: place order succeeds with valid cart and address, place order with empty cart throws `BusinessException`, cancel order within 48h succeeds and refunds gift points, cancel order after 48h throws `BusinessException`. |

---

## Summary Table

| Layer | File Count | Key Responsibility |
|-------|-----------|-------------------|
| Frontend pages | 9 | All 9 user-facing screens |
| Frontend components | 4 | Navbar, BookCard, CartItemRow, StarRating |
| Frontend API | 6 | Axios wrappers for every backend endpoint |
| Frontend context | 2 | Auth state, Cart state |
| Frontend types/utils | 2 | TypeScript interfaces, helper functions |
| Frontend tests | 3 | Component + utility unit tests |
| Backend controllers | 7 | REST API endpoints |
| Backend services | 6 | Business logic layer |
| Backend entities | 11 | JPA database models |
| Backend DTOs | 13 | Request/response data transfer objects |
| Backend repositories | 8 | Spring Data JPA database queries |
| Backend security | 3 | JWT filter, provider, user details |
| Backend exceptions | 3 | Error handling |
| DB migrations | 2 | Schema creation + seed data |
| Config/docs | 5 | pom.xml, application.properties, openapi.yaml, README.md, requirements.md |
| **Total** | **~103** | **Full-stack e-commerce bookstore** |
