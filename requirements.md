# Requirements — Book Worm E-Commerce Bookstore

> AI Specialist Capstone Project  
> Source: *AI Specialist - Cloud FullStack - Capstone instructions.pptx*

---

## 1. Project Objective

Build an end-to-end, locally runnable e-commerce bookstore platform using an Agentic IDE (IBM Bob). The focus is not only on the outcome, but on demonstrating AI-assisted development to think, build, and solve problems in a modern engineering workflow.

---

## 2. Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Tailwind CSS, Vite |
| Backend | Java 17, Spring Boot 3.2.5 |
| Database | PostgreSQL 16 |
| API Spec | OpenAPI 3 (openapi.yaml) |
| Build | Maven |
| Testing | JUnit 5, Mockito, React Testing Library |
| Auth | JWT (stateless) |

---

## 3. Customer Journeys (from Slide 3)

The application covers the following end-to-end customer journeys:

1. **Login Page** — User authentication
2. **User Authentication** — Secure sign-in and registration
3. **Access Product Catalogue** — Browse books per category
4. **E-Store Home** — Landing page with available books
5. **Select Category** — Filter books by genre/category
6. **Browse Brands/Authors** — Explore books by author
7. **Select Product** — View book details with delivery date; related books shown
8. **Add to Basket** — Add, update, and remove cart items
9. **Select Delivery Address** — Choose from saved addresses at checkout
10. **Initiate Payment** — Redeem gift points; pay by credit/debit card
11. **Payment Confirmation** — Simulated payment always succeeds; order placed
12. **Purchase Confirmation** — Order confirmation screen with order summary
13. **Order History** — Browse past orders; Buy Again feature; Cancel within 48 hours
14. **Recommendations** — Items recommended based on order history

---

## 4. Functional Requirements

### 4.1 Authentication
- Register with name, email, and password
- Login with email and password
- Passwords hashed with BCrypt; never stored in plaintext
- JWT token returned on successful login
- All user-specific endpoints protected by JWT

### 4.2 Book Catalogue
- Display books with cover image, title, author, price, rating, and delivery date
- Browse by category (sidebar navigation)
- Search by title or author name
- Sort by: Newest, Price (asc/desc), Top Rated
- Paginated results (10 per page)

### 4.3 Book Details
- Full book information: description, ISBN, language, pages, published year
- Average rating and reviews
- Related book recommendations

### 4.4 Shopping Cart
- Add books to cart (authenticated users only)
- Update item quantity
- Remove items from cart
- Display running total
- Cart persisted in database per user

### 4.5 Checkout
- Select from saved delivery addresses
- Display order summary with subtotal
- Apply gift points (1 point = ₹1 discount)
- Validate sufficient gift point balance

### 4.6 Payment
- Simulate credit card and debit card payment
- Payment always succeeds (no real gateway)
- Capture only masked card number (last 4 digits) — no real card data stored
- Award gift points on payment: 1 point per ₹10 spent

### 4.7 Order Confirmation
- Display confirmation screen with order ID, items, total, delivery address
- Show estimated delivery date

### 4.8 Order History
- List all past orders for the logged-in user (newest first)
- Display order status: PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED
- **Buy Again** — restores all items from a past order to the current cart
- **Cancel Order** — allowed only within 48 hours of placement; gift points refunded on cancellation

### 4.9 Gift Points
- Each user has a gift points balance
- Earned: 1 point per ₹10 spent at payment
- Redeemed: at checkout (1 point = ₹1 off)
- Balance cannot go negative
- Points refunded if order is cancelled

---

## 5. Non-Functional Requirements

### 5.1 Security
- Passwords hashed with BCrypt (never plaintext)
- No real payment card data stored — masked strings only
- All secrets (DB credentials, JWT secret) via environment variables
- Input validation on all endpoints
- API endpoints secured by JWT; unauthenticated access returns 401

### 5.2 Performance
- API response time < 500 ms for catalogue queries
- Frontend loads initial page in < 3 seconds

### 5.3 Localability
- Application runs fully on a local machine
- No paid cloud services required
- All setup documented in README.md

---

## 6. Pages / Screens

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

---

## 7. Database Seed Data

| Entity | Count |
|--------|-------|
| Books | 30 |
| Categories | 6 |
| Authors | 15 |
| Users | 5 demo accounts |
| Addresses | 8 delivery addresses |
| Orders | 15 historical orders |
| Reviews | 40 sample reviews |
| Gift Points | Different balances per user |

> **Note:** These are proposed development seed-data quantities to enable local demo, not requirements specified in the presentation.

### Example Books

| Book | Category | Price |
|------|----------|-------|
| Atomic Habits | Self-Help | ₹499 |
| Clean Code | Technology | ₹699 |
| The Psychology of Money | Finance | ₹399 |
| Deep Work | Productivity | ₹449 |
| The Alchemist | Fiction | ₹299 |

### Demo Credentials

| Email | Password | Gift Points |
|-------|----------|-------------|
| arjun@demo.com | password123 | 350 |
| priya@demo.com | password123 | 120 |
| ravi@demo.com | password123 | 0 |
| meera@demo.com | password123 | 500 |
| kiran@demo.com | password123 | 75 |

---

## 8. Development Workflow (from Slide 12)

The capstone follows this IBM Bob–assisted workflow:

| Step | Activity |
|------|----------|
| 1 | Analyze wireframes (slides 5–10), identify entities and features |
| 2 | Open IBM Bob, start a new session |
| 3 | Generate OpenAPI specification |
| 4 | Generate Spring Boot backend code |
| 5 | Set up project locally (IntelliJ / VS Code) |
| 6 | Configure PostgreSQL and `application.properties` |
| 7 | Run application (`mvn spring-boot:run`), verify startup |
| 8 | Test APIs (Insomnia / browser) |
| 9 | Git check-in → feature branch → Pull Request |

---

## 9. Completion Criteria

The project is considered complete when **all** of the following are true:

- [ ] All 9 screens work end-to-end
- [ ] Users can log in with demo credentials
- [ ] Book catalogue loads from PostgreSQL
- [ ] Search and category filters work
- [ ] Cart totals are calculated correctly
- [ ] Users can complete a simulated purchase
- [ ] Orders are persisted and appear in order history
- [ ] Buy Again restores previously purchased items to cart
- [ ] Cancellation is restricted to the first 48 hours
- [ ] Gift points are deducted at checkout and refunded on cancellation
- [ ] Gift points are earned after payment
- [ ] APIs are documented (`openapi.yaml`) and tested
- [ ] Application runs locally using documented commands (`README.md`)
- [ ] GitHub PR and demo recording prepared

---

## 10. Assumptions

The following assumptions were made where the presentation did not specify details:

1. **INR (₹) pricing** — prices are in Indian Rupees based on the example books shown.
2. **Simulated payment** — the presentation shows a payment screen but does not specify a payment gateway; payment always succeeds automatically.
3. **Cover images** — served via public URLs (picsum.photos placeholders); no image upload required.
4. **Single currency** — no multi-currency support required.
5. **Delivery date** — displayed as a calculated estimate (order date + 3 days); no logistics integration.
6. **Recommendations** — implemented as "top-rated featured books"; no ML model required.
7. **Wishlist / My Writers** — navigation items shown in wireframe but not part of core customer journey; not implemented in this version.
8. **Cloud deployment** — optional; local execution is the primary target per the capstone instructions.
