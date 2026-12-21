-- V1__init_schema.sql
-- Full schema for E-Commerce Bookstore

CREATE TABLE IF NOT EXISTS users (
    id            BIGSERIAL PRIMARY KEY,
    name          VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE IF NOT EXISTS authors (
    id   BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    bio  TEXT
);

CREATE TABLE IF NOT EXISTS books (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(500) NOT NULL,
    description     TEXT,
    isbn            VARCHAR(20),
    price           NUMERIC(10,2) NOT NULL,
    cover_image_url VARCHAR(1000),
    published_year  INT,
    language        VARCHAR(50) DEFAULT 'English',
    pages           INT,
    stock           INT          DEFAULT 100,
    featured        BOOLEAN      DEFAULT FALSE,
    category_id     BIGINT REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS book_authors (
    book_id   BIGINT NOT NULL REFERENCES books(id),
    author_id BIGINT NOT NULL REFERENCES authors(id),
    PRIMARY KEY (book_id, author_id)
);

CREATE TABLE IF NOT EXISTS reviews (
    id         BIGSERIAL PRIMARY KEY,
    book_id    BIGINT    NOT NULL REFERENCES books(id),
    user_id    BIGINT    NOT NULL REFERENCES users(id),
    rating     INT       NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment    TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS addresses (
    id              BIGSERIAL PRIMARY KEY,
    user_id         BIGINT       NOT NULL REFERENCES users(id),
    label           VARCHAR(100),
    recipient_name  VARCHAR(255) NOT NULL,
    street          VARCHAR(500) NOT NULL,
    city            VARCHAR(100) NOT NULL,
    state           VARCHAR(100) NOT NULL,
    postal_code     VARCHAR(20)  NOT NULL,
    country         VARCHAR(100) NOT NULL DEFAULT 'India',
    phone           VARCHAR(20)  NOT NULL
);

CREATE TABLE IF NOT EXISTS gift_points (
    id               BIGSERIAL PRIMARY KEY,
    user_id          BIGINT NOT NULL UNIQUE REFERENCES users(id),
    balance          INT    NOT NULL DEFAULT 0,
    lifetime_earned  INT    NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS carts (
    id      BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS cart_items (
    id         BIGSERIAL PRIMARY KEY,
    cart_id    BIGINT         NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
    book_id    BIGINT         NOT NULL REFERENCES books(id),
    quantity   INT            NOT NULL DEFAULT 1,
    unit_price NUMERIC(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
    id              BIGSERIAL PRIMARY KEY,
    user_id         BIGINT         NOT NULL REFERENCES users(id),
    address_id      BIGINT         REFERENCES addresses(id),
    status          VARCHAR(50)    NOT NULL DEFAULT 'PENDING',
    total_amount    NUMERIC(10,2) NOT NULL,
    gift_points_used INT           DEFAULT 0,
    payment_method  VARCHAR(50),
    card_masked     VARCHAR(50),
    created_at      TIMESTAMP     NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
    id         BIGSERIAL PRIMARY KEY,
    order_id   BIGINT         NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    book_id    BIGINT         NOT NULL REFERENCES books(id),
    quantity   INT            NOT NULL DEFAULT 1,
    unit_price NUMERIC(10,2) NOT NULL
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_books_category ON books(category_id);
CREATE INDEX IF NOT EXISTS idx_reviews_book   ON reviews(book_id);
CREATE INDEX IF NOT EXISTS idx_orders_user    ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_cart ON cart_items(cart_id);
