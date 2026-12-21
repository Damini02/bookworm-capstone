-- V2__seed_data.sql
-- Realistic demo data: 6 categories, 15 authors, 30 books, 5 users, 8 addresses,
--                      15 orders, 40 reviews, 5 gift_points balances

-- ─── CATEGORIES ─────────────────────────────────────────────────────────────
INSERT INTO categories (name, description) VALUES
  ('Fiction',      'Literary fiction, novels and short stories'),
  ('Technology',   'Programming, software engineering and computer science'),
  ('Self-Help',    'Personal development and mindset'),
  ('Finance',      'Personal finance, investing and economics'),
  ('Productivity', 'Time management, focus and deep work strategies'),
  ('Biography',    'Memoirs and biographies of inspiring individuals')
ON CONFLICT (name) DO NOTHING;

-- ─── AUTHORS ────────────────────────────────────────────────────────────────
INSERT INTO authors (name, bio) VALUES
  ('James Clear',       'James Clear is an author and speaker focused on habits and decision-making.'),
  ('Robert C. Martin',  'Robert C. Martin, also known as Uncle Bob, is a software engineer and author.'),
  ('Morgan Housel',     'Morgan Housel is a partner at Collaborative Fund and former columnist.'),
  ('Cal Newport',       'Cal Newport is a computer scientist and author of books on productivity.'),
  ('Paulo Coelho',      'Paulo Coelho is a Brazilian lyricist and novelist.'),
  ('Daniel Kahneman',   'Daniel Kahneman is a psychologist and Nobel laureate in Economics.'),
  ('Yuval Noah Harari', 'Yuval Noah Harari is an Israeli public intellectual and historian.'),
  ('Eric Ries',         'Eric Ries is an entrepreneur and author of The Lean Startup.'),
  ('Nassim Taleb',      'Nassim Nicholas Taleb is a risk analyst and author.'),
  ('Brené Brown',       'Brené Brown is a research professor and author on vulnerability.'),
  ('Malcolm Gladwell',  'Malcolm Gladwell is a journalist and bestselling author.'),
  ('Ryan Holiday',      'Ryan Holiday is an author and marketer specialising in Stoic philosophy.'),
  ('Viktor Frankl',     'Viktor Frankl was an Austrian psychiatrist and Holocaust survivor.'),
  ('Chimamanda Adichie','Chimamanda Ngozi Adichie is a Nigerian writer and feminist.'),
  ('Richard Feynman',   'Richard Feynman was an American theoretical physicist and Nobel laureate.')
ON CONFLICT DO NOTHING;

-- ─── BOOKS ──────────────────────────────────────────────────────────────────
INSERT INTO books (title, description, isbn, price, cover_image_url, published_year, language, pages, stock, featured, category_id)
VALUES
-- Self-Help (category 3)
('Atomic Habits',
 'An Easy & Proven Way to Build Good Habits & Break Bad Ones. James Clear explains how tiny changes in behaviour lead to remarkable results.',
 '978-0735211292', 499.00, 'https://covers.openlibrary.org/b/id/10527843-L.jpg', 2018, 'English', 320, 150, TRUE,
 (SELECT id FROM categories WHERE name = 'Self-Help')),

('The 5 AM Club',
 'Own Your Morning, Elevate Your Life. A guide to maximising your first hour of the day for peak performance.',
 '978-1443456623', 349.00, 'https://covers.openlibrary.org/b/id/10494710-L.jpg', 2018, 'English', 336, 90, FALSE,
 (SELECT id FROM categories WHERE name = 'Self-Help')),

('Daring Greatly',
 'How the Courage to Be Vulnerable Transforms the Way We Live, Love, Parent, and Lead by Brené Brown.',
 '978-1592408412', 429.00, 'https://covers.openlibrary.org/b/id/10516461-L.jpg', 2012, 'English', 320, 80, FALSE,
 (SELECT id FROM categories WHERE name = 'Self-Help')),

('The Obstacle Is the Way',
 'The Timeless Art of Turning Trials into Triumph — Ryan Holiday on Stoic philosophy for modern life.',
 '978-1591846352', 379.00, 'https://covers.openlibrary.org/b/id/10439671-L.jpg', 2014, 'English', 224, 110, FALSE,
 (SELECT id FROM categories WHERE name = 'Self-Help')),

-- Technology (category 2)
('Clean Code',
 'A Handbook of Agile Software Craftsmanship. Robert C. Martin''s classic guide to writing readable, maintainable code.',
 '978-0132350884', 699.00, 'https://covers.openlibrary.org/b/id/8101182-L.jpg', 2008, 'English', 464, 200, TRUE,
 (SELECT id FROM categories WHERE name = 'Technology')),

('The Pragmatic Programmer',
 'From Journeyman to Master. Timeless advice for software developers on tools, techniques and mindset.',
 '978-0135957059', 749.00, 'https://covers.openlibrary.org/b/id/10110415-L.jpg', 2019, 'English', 352, 120, TRUE,
 (SELECT id FROM categories WHERE name = 'Technology')),

('The Lean Startup',
 'How Today''s Entrepreneurs Use Continuous Innovation to Create Radically Successful Businesses.',
 '978-0307887894', 549.00, 'https://covers.openlibrary.org/b/id/9340978-L.jpg', 2011, 'English', 336, 100, FALSE,
 (SELECT id FROM categories WHERE name = 'Technology')),

('Designing Data-Intensive Applications',
 'The Big Ideas Behind Reliable, Scalable, and Maintainable Systems. A deep dive into distributed data systems.',
 '978-1449373320', 899.00, 'https://covers.openlibrary.org/b/id/10515572-L.jpg', 2017, 'English', 616, 70, FALSE,
 (SELECT id FROM categories WHERE name = 'Technology')),

('You Don''t Know JS',
 'Up & Going — the first book in the definitive series on JavaScript internals by Kyle Simpson.',
 '978-1491924464', 399.00, 'https://covers.openlibrary.org/b/id/10495826-L.jpg', 2015, 'English', 278, 85, FALSE,
 (SELECT id FROM categories WHERE name = 'Technology')),

-- Finance (category 4)
('The Psychology of Money',
 'Timeless lessons on wealth, greed, and happiness by Morgan Housel.',
 '978-0857197689', 399.00, 'https://covers.openlibrary.org/b/id/10497174-L.jpg', 2020, 'English', 256, 180, TRUE,
 (SELECT id FROM categories WHERE name = 'Finance')),

('Rich Dad Poor Dad',
 'What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not.',
 '978-1612680194', 299.00, 'https://covers.openlibrary.org/b/id/9256190-L.jpg', 2000, 'English', 207, 200, FALSE,
 (SELECT id FROM categories WHERE name = 'Finance')),

('The Intelligent Investor',
 'The Definitive Book on Value Investing by Benjamin Graham — revised edition with updated commentary.',
 '978-0060555665', 599.00, 'https://covers.openlibrary.org/b/id/9341027-L.jpg', 2003, 'English', 640, 60, FALSE,
 (SELECT id FROM categories WHERE name = 'Finance')),

('Thinking, Fast and Slow',
 'Daniel Kahneman explores the two systems that drive the way we think — fast, intuitive thinking and slow, deliberate thinking.',
 '978-0374533557', 499.00, 'https://covers.openlibrary.org/b/id/10497146-L.jpg', 2011, 'English', 499, 90, FALSE,
 (SELECT id FROM categories WHERE name = 'Finance')),

('Fooled by Randomness',
 'The Hidden Role of Chance in Life and in the Markets. Nassim Taleb on luck, uncertainty and risk.',
 '978-0812975215', 449.00, 'https://covers.openlibrary.org/b/id/9341017-L.jpg', 2001, 'English', 316, 75, FALSE,
 (SELECT id FROM categories WHERE name = 'Finance')),

-- Productivity (category 5)
('Deep Work',
 'Rules for Focused Success in a Distracted World. Cal Newport argues that the ability to focus is the superpower of the 21st century.',
 '978-1455586691', 449.00, 'https://covers.openlibrary.org/b/id/10497045-L.jpg', 2016, 'English', 304, 140, TRUE,
 (SELECT id FROM categories WHERE name = 'Productivity')),

('Getting Things Done',
 'The Art of Stress-Free Productivity. David Allen''s classic framework for personal organisation.',
 '978-0143126560', 379.00, 'https://covers.openlibrary.org/b/id/9340979-L.jpg', 2001, 'English', 352, 95, FALSE,
 (SELECT id FROM categories WHERE name = 'Productivity')),

('Essentialism',
 'The Disciplined Pursuit of Less. Greg McKeown''s guide to focusing only on what truly matters.',
 '978-0804137386', 419.00, 'https://covers.openlibrary.org/b/id/10516462-L.jpg', 2014, 'English', 272, 110, FALSE,
 (SELECT id FROM categories WHERE name = 'Productivity')),

('Make Time',
 'How to Focus on What Matters Every Day by Jake Knapp and John Zeratsky.',
 '978-0525572428', 349.00, 'https://covers.openlibrary.org/b/id/10516459-L.jpg', 2018, 'English', 304, 85, FALSE,
 (SELECT id FROM categories WHERE name = 'Productivity')),

('The One Thing',
 'The Surprisingly Simple Truth Behind Extraordinary Results by Gary Keller.',
 '978-1885167774', 329.00, 'https://covers.openlibrary.org/b/id/10516460-L.jpg', 2013, 'English', 240, 100, FALSE,
 (SELECT id FROM categories WHERE name = 'Productivity')),

-- Fiction (category 1)
('The Alchemist',
 'A magical story about Santiago, an Andalusian shepherd boy, and his journey to find a worldly treasure.',
 '978-0062315007', 299.00, 'https://covers.openlibrary.org/b/id/10516457-L.jpg', 1988, 'English', 208, 220, TRUE,
 (SELECT id FROM categories WHERE name = 'Fiction')),

('Sapiens',
 'A Brief History of Humankind. Yuval Noah Harari traces the history of the human species from the Stone Age.',
 '978-0062316097', 549.00, 'https://covers.openlibrary.org/b/id/10497147-L.jpg', 2011, 'English', 443, 130, TRUE,
 (SELECT id FROM categories WHERE name = 'Fiction')),

('The Midnight Library',
 'A novel about all the choices that go into a life well-lived. Matt Haig''s bestseller.',
 '978-0525559474', 349.00, 'https://covers.openlibrary.org/b/id/10516458-L.jpg', 2020, 'English', 288, 115, FALSE,
 (SELECT id FROM categories WHERE name = 'Fiction')),

('Half of a Yellow Sun',
 'Chimamanda Ngozi Adichie''s epic novel set before and during the Nigerian Civil War.',
 '978-1400044160', 379.00, 'https://covers.openlibrary.org/b/id/10516454-L.jpg', 2006, 'English', 544, 70, FALSE,
 (SELECT id FROM categories WHERE name = 'Fiction')),

('Tipping Point',
 'How Little Things Can Make a Big Difference. Malcolm Gladwell''s exploration of social epidemics.',
 '978-0316346627', 329.00, 'https://covers.openlibrary.org/b/id/9340977-L.jpg', 2000, 'English', 301, 90, FALSE,
 (SELECT id FROM categories WHERE name = 'Fiction')),

('Man''s Search for Meaning',
 'Viktor Frankl''s memoir and therapeutic framework based on his Holocaust survival experience.',
 '978-0807014271', 279.00, 'https://covers.openlibrary.org/b/id/9341020-L.jpg', 1946, 'English', 165, 160, FALSE,
 (SELECT id FROM categories WHERE name = 'Fiction')),

-- Biography (category 6)
('Surely You''re Joking, Mr. Feynman!',
 'Adventures of a Curious Character — Richard Feynman''s entertaining memoir of an unconventional life in science.',
 '978-0393316049', 449.00, 'https://covers.openlibrary.org/b/id/9341021-L.jpg', 1985, 'English', 352, 80, FALSE,
 (SELECT id FROM categories WHERE name = 'Biography')),

('Homo Deus',
 'A Brief History of Tomorrow. Yuval Noah Harari''s follow-up to Sapiens, exploring what happens next.',
 '978-0062464316', 499.00, 'https://covers.openlibrary.org/b/id/10497148-L.jpg', 2015, 'English', 464, 95, FALSE,
 (SELECT id FROM categories WHERE name = 'Biography')),

('Ego is the Enemy',
 'Ryan Holiday on how our ego holds us back at every stage of our life and work.',
 '978-1591847816', 359.00, 'https://covers.openlibrary.org/b/id/10516455-L.jpg', 2016, 'English', 240, 105, FALSE,
 (SELECT id FROM categories WHERE name = 'Biography')),

('Outliers',
 'The Story of Success. Malcolm Gladwell examines what makes high achievers different.',
 '978-0316017930', 349.00, 'https://covers.openlibrary.org/b/id/9340980-L.jpg', 2008, 'English', 309, 120, FALSE,
 (SELECT id FROM categories WHERE name = 'Biography')),

('21 Lessons for the 21st Century',
 'Yuval Noah Harari''s most timely book, addressing the most pressing questions of today.',
 '978-0525512172', 479.00, 'https://covers.openlibrary.org/b/id/10497149-L.jpg', 2018, 'English', 400, 85, FALSE,
 (SELECT id FROM categories WHERE name = 'Biography'));

-- ─── BOOK-AUTHOR LINKS ─────────────────────────────────────────────────────
INSERT INTO book_authors (book_id, author_id) VALUES
  ((SELECT id FROM books WHERE isbn='978-0735211292'), (SELECT id FROM authors WHERE name='James Clear')),
  ((SELECT id FROM books WHERE isbn='978-0132350884'), (SELECT id FROM authors WHERE name='Robert C. Martin')),
  ((SELECT id FROM books WHERE isbn='978-0857197689'), (SELECT id FROM authors WHERE name='Morgan Housel')),
  ((SELECT id FROM books WHERE isbn='978-1455586691'), (SELECT id FROM authors WHERE name='Cal Newport')),
  ((SELECT id FROM books WHERE isbn='978-0062315007'), (SELECT id FROM authors WHERE name='Paulo Coelho')),
  ((SELECT id FROM books WHERE isbn='978-0374533557'), (SELECT id FROM authors WHERE name='Daniel Kahneman')),
  ((SELECT id FROM books WHERE isbn='978-0062316097'), (SELECT id FROM authors WHERE name='Yuval Noah Harari')),
  ((SELECT id FROM books WHERE isbn='978-0307887894'), (SELECT id FROM authors WHERE name='Eric Ries')),
  ((SELECT id FROM books WHERE isbn='978-0812975215'), (SELECT id FROM authors WHERE name='Nassim Taleb')),
  ((SELECT id FROM books WHERE isbn='978-1592408412'), (SELECT id FROM authors WHERE name='Brené Brown')),
  ((SELECT id FROM books WHERE isbn='978-0316346627'), (SELECT id FROM authors WHERE name='Malcolm Gladwell')),
  ((SELECT id FROM books WHERE isbn='978-1591846352'), (SELECT id FROM authors WHERE name='Ryan Holiday')),
  ((SELECT id FROM books WHERE isbn='978-0807014271'), (SELECT id FROM authors WHERE name='Viktor Frankl')),
  ((SELECT id FROM books WHERE isbn='978-1400044160'), (SELECT id FROM authors WHERE name='Chimamanda Adichie')),
  ((SELECT id FROM books WHERE isbn='978-0393316049'), (SELECT id FROM authors WHERE name='Richard Feynman')),
  ((SELECT id FROM books WHERE isbn='978-0062464316'), (SELECT id FROM authors WHERE name='Yuval Noah Harari')),
  ((SELECT id FROM books WHERE isbn='978-1591847816'), (SELECT id FROM authors WHERE name='Ryan Holiday')),
  ((SELECT id FROM books WHERE isbn='978-0316017930'), (SELECT id FROM authors WHERE name='Malcolm Gladwell')),
  ((SELECT id FROM books WHERE isbn='978-0525512172'), (SELECT id FROM authors WHERE name='Yuval Noah Harari')),
  ((SELECT id FROM books WHERE isbn='978-0135957059'), (SELECT id FROM authors WHERE name='Robert C. Martin')),
  ((SELECT id FROM books WHERE isbn='978-1443456623'), (SELECT id FROM authors WHERE name='Brené Brown')),
  ((SELECT id FROM books WHERE isbn='978-1612680194'), (SELECT id FROM authors WHERE name='Morgan Housel')),
  ((SELECT id FROM books WHERE isbn='978-0060555665'), (SELECT id FROM authors WHERE name='Daniel Kahneman')),
  ((SELECT id FROM books WHERE isbn='978-1449373320'), (SELECT id FROM authors WHERE name='Robert C. Martin')),
  ((SELECT id FROM books WHERE isbn='978-1491924464'), (SELECT id FROM authors WHERE name='Eric Ries')),
  ((SELECT id FROM books WHERE isbn='978-0143126560'), (SELECT id FROM authors WHERE name='Cal Newport')),
  ((SELECT id FROM books WHERE isbn='978-0804137386'), (SELECT id FROM authors WHERE name='Brené Brown')),
  ((SELECT id FROM books WHERE isbn='978-0525572428'), (SELECT id FROM authors WHERE name='Cal Newport')),
  ((SELECT id FROM books WHERE isbn='978-1885167774'), (SELECT id FROM authors WHERE name='James Clear')),
  ((SELECT id FROM books WHERE isbn='978-0525559474'), (SELECT id FROM authors WHERE name='Malcolm Gladwell'));

-- ─── USERS ──────────────────────────────────────────────────────────────────
-- Passwords are bcrypt hashed. Plaintext = "password123" for all demo users
INSERT INTO users (name, email, password_hash) VALUES
  ('Arjun Sharma',   'arjun@demo.com',   '$2b$10$hPVnFAgBTtri8gHCZcL6y.AhcpTfL5M0EJ9l0J0Ud0122hkZyk12K'),
  ('Priya Patel',    'priya@demo.com',   '$2b$10$hPVnFAgBTtri8gHCZcL6y.AhcpTfL5M0EJ9l0J0Ud0122hkZyk12K'),
  ('Rahul Verma',    'rahul@demo.com',   '$2b$10$hPVnFAgBTtri8gHCZcL6y.AhcpTfL5M0EJ9l0J0Ud0122hkZyk12K'),
  ('Sneha Iyer',     'sneha@demo.com',   '$2b$10$hPVnFAgBTtri8gHCZcL6y.AhcpTfL5M0EJ9l0J0Ud0122hkZyk12K'),
  ('Vikram Nair',    'vikram@demo.com',  '$2b$10$hPVnFAgBTtri8gHCZcL6y.AhcpTfL5M0EJ9l0J0Ud0122hkZyk12K')
ON CONFLICT (email) DO NOTHING;

-- ─── CARTS (one per user) ───────────────────────────────────────────────────
INSERT INTO carts (user_id) SELECT id FROM users ON CONFLICT DO NOTHING;

-- ─── GIFT POINTS ────────────────────────────────────────────────────────────
INSERT INTO gift_points (user_id, balance, lifetime_earned) VALUES
  ((SELECT id FROM users WHERE email='arjun@demo.com'),  350, 350),
  ((SELECT id FROM users WHERE email='priya@demo.com'),  120, 500),
  ((SELECT id FROM users WHERE email='rahul@demo.com'),  0,   200),
  ((SELECT id FROM users WHERE email='sneha@demo.com'),  75,  75),
  ((SELECT id FROM users WHERE email='vikram@demo.com'), 500, 1200)
ON CONFLICT DO NOTHING;

-- ─── ADDRESSES ──────────────────────────────────────────────────────────────
INSERT INTO addresses (user_id, label, recipient_name, street, city, state, postal_code, country, phone) VALUES
  ((SELECT id FROM users WHERE email='arjun@demo.com'),  'Home',   'Arjun Sharma',   '12 MG Road, Koramangala',      'Bengaluru',   'Karnataka',       '560034', 'India', '9876543210'),
  ((SELECT id FROM users WHERE email='arjun@demo.com'),  'Office', 'Arjun Sharma',   '45 Tech Park, Whitefield',      'Bengaluru',   'Karnataka',       '560066', 'India', '9876543211'),
  ((SELECT id FROM users WHERE email='priya@demo.com'),  'Home',   'Priya Patel',    '78 Juhu Beach Road',           'Mumbai',      'Maharashtra',     '400049', 'India', '9123456780'),
  ((SELECT id FROM users WHERE email='rahul@demo.com'),  'Home',   'Rahul Verma',    '23 Connaught Place',           'New Delhi',   'Delhi',           '110001', 'India', '9871234560'),
  ((SELECT id FROM users WHERE email='rahul@demo.com'),  'Parents','Suresh Verma',   '5 Civil Lines',                'Lucknow',     'Uttar Pradesh',   '226001', 'India', '9871234561'),
  ((SELECT id FROM users WHERE email='sneha@demo.com'),  'Home',   'Sneha Iyer',     '90 Anna Nagar, 2nd Street',    'Chennai',     'Tamil Nadu',      '600040', 'India', '9445566778'),
  ((SELECT id FROM users WHERE email='vikram@demo.com'), 'Home',   'Vikram Nair',    '14 Marine Drive',              'Kochi',       'Kerala',          '682001', 'India', '9846001234'),
  ((SELECT id FROM users WHERE email='vikram@demo.com'), 'Office', 'Vikram Nair',    '88 Cyber City Tower B',        'Gurugram',    'Haryana',         '122002', 'India', '9846001235');

-- ─── ORDERS ─────────────────────────────────────────────────────────────────
-- Historical orders with varying statuses (all CONFIRMED / DELIVERED for history)
INSERT INTO orders (user_id, address_id, status, total_amount, gift_points_used, payment_method, card_masked, created_at) VALUES
  ((SELECT id FROM users WHERE email='arjun@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Arjun Sharma' AND label='Home'),
   'DELIVERED', 1198.00, 0, 'CREDIT_CARD', '****-****-****-4321',
   NOW() - INTERVAL '30 days'),

  ((SELECT id FROM users WHERE email='arjun@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Arjun Sharma' AND label='Home'),
   'CONFIRMED', 699.00, 50, 'DEBIT_CARD', '****-****-****-9876',
   NOW() - INTERVAL '5 days'),

  ((SELECT id FROM users WHERE email='priya@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Priya Patel'),
   'DELIVERED', 848.00, 0, 'CREDIT_CARD', '****-****-****-1111',
   NOW() - INTERVAL '45 days'),

  ((SELECT id FROM users WHERE email='priya@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Priya Patel'),
   'CONFIRMED', 449.00, 0, 'CREDIT_CARD', '****-****-****-2222',
   NOW() - INTERVAL '3 days'),

  ((SELECT id FROM users WHERE email='rahul@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Rahul Verma'),
   'DELIVERED', 1248.00, 100, 'DEBIT_CARD', '****-****-****-5555',
   NOW() - INTERVAL '60 days'),

  ((SELECT id FROM users WHERE email='rahul@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Rahul Verma'),
   'SHIPPED', 549.00, 0, 'CREDIT_CARD', '****-****-****-6666',
   NOW() - INTERVAL '2 days'),

  ((SELECT id FROM users WHERE email='sneha@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Sneha Iyer'),
   'DELIVERED', 798.00, 0, 'CREDIT_CARD', '****-****-****-7777',
   NOW() - INTERVAL '20 days'),

  ((SELECT id FROM users WHERE email='sneha@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Sneha Iyer'),
   'CONFIRMED', 299.00, 75, 'DEBIT_CARD', '****-****-****-8888',
   NOW() - INTERVAL '1 days'),

  ((SELECT id FROM users WHERE email='vikram@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Vikram Nair' AND label='Home'),
   'DELIVERED', 1648.00, 200, 'CREDIT_CARD', '****-****-****-9999',
   NOW() - INTERVAL '90 days'),

  ((SELECT id FROM users WHERE email='vikram@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Vikram Nair' AND label='Home'),
   'DELIVERED', 998.00, 0, 'CREDIT_CARD', '****-****-****-3333',
   NOW() - INTERVAL '15 days'),

  ((SELECT id FROM users WHERE email='vikram@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Vikram Nair' AND label='Office'),
   'CONFIRMED', 1348.00, 500, 'DEBIT_CARD', '****-****-****-4444',
   NOW() - INTERVAL '4 days'),

  ((SELECT id FROM users WHERE email='arjun@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Arjun Sharma' AND label='Office'),
   'DELIVERED', 448.00, 0, 'CREDIT_CARD', '****-****-****-1234',
   NOW() - INTERVAL '10 days'),

  ((SELECT id FROM users WHERE email='priya@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Priya Patel'),
   'CANCELLED', 349.00, 0, 'CREDIT_CARD', '****-****-****-2345',
   NOW() - INTERVAL '8 days'),

  ((SELECT id FROM users WHERE email='rahul@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Suresh Verma'),
   'DELIVERED', 578.00, 0, 'DEBIT_CARD', '****-****-****-3456',
   NOW() - INTERVAL '25 days'),

  ((SELECT id FROM users WHERE email='sneha@demo.com'),
   (SELECT id FROM addresses WHERE recipient_name='Sneha Iyer'),
   'DELIVERED', 428.00, 0, 'CREDIT_CARD', '****-****-****-4567',
   NOW() - INTERVAL '35 days');

-- ─── ORDER ITEMS ────────────────────────────────────────────────────────────
-- Order 1 (arjun, delivered)
INSERT INTO order_items (order_id, book_id, quantity, unit_price)
SELECT o.id, b.id, 1, b.price
FROM orders o, books b
WHERE o.total_amount = 1198.00
  AND o.user_id = (SELECT id FROM users WHERE email='arjun@demo.com')
  AND o.status = 'DELIVERED'
  AND o.created_at < NOW() - INTERVAL '25 days'
  AND b.isbn IN ('978-0735211292', '978-0857197689')
LIMIT 2;

-- Order 2 (arjun, confirmed recent)
INSERT INTO order_items (order_id, book_id, quantity, unit_price)
SELECT o.id, b.id, 1, b.price
FROM orders o, books b
WHERE o.total_amount = 699.00
  AND o.user_id = (SELECT id FROM users WHERE email='arjun@demo.com')
  AND b.isbn = '978-0132350884'
LIMIT 1;

-- Order 3 (priya, delivered)
INSERT INTO order_items (order_id, book_id, quantity, unit_price)
SELECT o.id, b.id, 1, b.price
FROM orders o, books b
WHERE o.total_amount = 848.00
  AND o.user_id = (SELECT id FROM users WHERE email='priya@demo.com')
  AND o.status = 'DELIVERED'
  AND b.isbn IN ('978-1455586691', '978-1612680194')
LIMIT 2;

-- Order 5 (rahul, delivered large)
INSERT INTO order_items (order_id, book_id, quantity, unit_price)
SELECT o.id, b.id, 1, b.price
FROM orders o, books b
WHERE o.total_amount = 1248.00
  AND o.user_id = (SELECT id FROM users WHERE email='rahul@demo.com')
  AND o.status = 'DELIVERED'
  AND b.isbn IN ('978-0062316097', '978-0135957059')
LIMIT 2;

-- ─── REVIEWS ────────────────────────────────────────────────────────────────
INSERT INTO reviews (book_id, user_id, rating, comment, created_at) VALUES
-- Atomic Habits
((SELECT id FROM books WHERE isbn='978-0735211292'),(SELECT id FROM users WHERE email='arjun@demo.com'),5,'Life-changing book! The 1% better every day concept has completely transformed how I approach goals.',NOW() - INTERVAL '25 days'),
((SELECT id FROM books WHERE isbn='978-0735211292'),(SELECT id FROM users WHERE email='priya@demo.com'),5,'Cannot recommend this enough. Easy to read and immediately applicable.',NOW() - INTERVAL '20 days'),
((SELECT id FROM books WHERE isbn='978-0735211292'),(SELECT id FROM users WHERE email='rahul@demo.com'),4,'Excellent framework for habit building. Some chapters feel repetitive but overall outstanding.',NOW() - INTERVAL '15 days'),
-- Clean Code
((SELECT id FROM books WHERE isbn='978-0132350884'),(SELECT id FROM users WHERE email='arjun@demo.com'),5,'A must-read for every developer. Uncle Bob''s principles are timeless.',NOW() - INTERVAL '10 days'),
((SELECT id FROM books WHERE isbn='978-0132350884'),(SELECT id FROM users WHERE email='sneha@demo.com'),4,'Very practical. Some examples are dated but the core ideas hold up perfectly.',NOW() - INTERVAL '8 days'),
((SELECT id FROM books WHERE isbn='978-0132350884'),(SELECT id FROM users WHERE email='vikram@demo.com'),5,'This book saved my career. I re-read it every year.',NOW() - INTERVAL '5 days'),
-- Psychology of Money
((SELECT id FROM books WHERE isbn='978-0857197689'),(SELECT id FROM users WHERE email='priya@demo.com'),5,'Morgan Housel writes beautifully. This changed how I think about investing.',NOW() - INTERVAL '30 days'),
((SELECT id FROM books WHERE isbn='978-0857197689'),(SELECT id FROM users WHERE email='rahul@demo.com'),5,'One of the best finance books I have ever read. No jargon, just wisdom.',NOW() - INTERVAL '22 days'),
((SELECT id FROM books WHERE isbn='978-0857197689'),(SELECT id FROM users WHERE email='vikram@demo.com'),4,'Brilliant storytelling. The chapter on "room for error" alone is worth the price.',NOW() - INTERVAL '18 days'),
-- Deep Work
((SELECT id FROM books WHERE isbn='978-1455586691'),(SELECT id FROM users WHERE email='arjun@demo.com'),4,'Fantastic book on focus. Cal Newport practices what he preaches.',NOW() - INTERVAL '12 days'),
((SELECT id FROM books WHERE isbn='978-1455586691'),(SELECT id FROM users WHERE email='sneha@demo.com'),5,'This book helped me eliminate distractions and triple my output.',NOW() - INTERVAL '9 days'),
-- The Alchemist
((SELECT id FROM books WHERE isbn='978-0062315007'),(SELECT id FROM users WHERE email='priya@demo.com'),5,'A timeless classic. Paulo Coelho''s prose is pure magic.',NOW() - INTERVAL '40 days'),
((SELECT id FROM books WHERE isbn='978-0062315007'),(SELECT id FROM users WHERE email='sneha@demo.com'),4,'Beautiful and inspiring. Perfect for anyone feeling lost.',NOW() - INTERVAL '35 days'),
((SELECT id FROM books WHERE isbn='978-0062315007'),(SELECT id FROM users WHERE email='vikram@demo.com'),5,'Read it in one sitting. Absolutely captivating.',NOW() - INTERVAL '28 days'),
-- Sapiens
((SELECT id FROM books WHERE isbn='978-0062316097'),(SELECT id FROM users WHERE email='rahul@demo.com'),5,'Harari is a genius. This book will change your worldview.',NOW() - INTERVAL '55 days'),
((SELECT id FROM books WHERE isbn='978-0062316097'),(SELECT id FROM users WHERE email='vikram@demo.com'),4,'Mind-blowing scope. Some interpretations are debatable but incredibly thought-provoking.',NOW() - INTERVAL '48 days'),
-- The Lean Startup
((SELECT id FROM books WHERE isbn='978-0307887894'),(SELECT id FROM users WHERE email='arjun@demo.com'),4,'Essential reading for anyone building a product. MVP thinking is gold.',NOW() - INTERVAL '33 days'),
-- Pragmatic Programmer
((SELECT id FROM books WHERE isbn='978-0135957059'),(SELECT id FROM users WHERE email='sneha@demo.com'),5,'Even better than the original edition. Full of actionable advice.',NOW() - INTERVAL '14 days'),
((SELECT id FROM books WHERE isbn='978-0135957059'),(SELECT id FROM users WHERE email='rahul@demo.com'),5,'My desk reference. Every tip is immediately useful.',NOW() - INTERVAL '11 days'),
-- Thinking Fast and Slow
((SELECT id FROM books WHERE isbn='978-0374533557'),(SELECT id FROM users WHERE email='priya@demo.com'),4,'Dense but rewarding. Kahneman''s research is meticulous.',NOW() - INTERVAL '37 days'),
((SELECT id FROM books WHERE isbn='978-0374533557'),(SELECT id FROM users WHERE email='vikram@demo.com'),5,'One of the most important books ever written. Changed how I make decisions.',NOW() - INTERVAL '32 days'),
-- Rich Dad Poor Dad
((SELECT id FROM books WHERE isbn='978-1612680194'),(SELECT id FROM users WHERE email='arjun@demo.com'),3,'Inspirational but light on specifics. Good for beginners.',NOW() - INTERVAL '44 days'),
((SELECT id FROM books WHERE isbn='978-1612680194'),(SELECT id FROM users WHERE email='sneha@demo.com'),4,'A wake-up call about financial literacy. Easy and fast read.',NOW() - INTERVAL '41 days'),
-- Daring Greatly
((SELECT id FROM books WHERE isbn='978-1592408412'),(SELECT id FROM users WHERE email='priya@demo.com'),5,'Brené Brown is brilliant. This book gave me permission to be vulnerable.',NOW() - INTERVAL '19 days'),
-- Man's Search for Meaning
((SELECT id FROM books WHERE isbn='978-0807014271'),(SELECT id FROM users WHERE email='rahul@demo.com'),5,'One of the most profound books I have ever read. Everyone should read this.',NOW() - INTERVAL '58 days'),
((SELECT id FROM books WHERE isbn='978-0807014271'),(SELECT id FROM users WHERE email='vikram@demo.com'),5,'Humbling and beautiful. Victor Frankl''s courage is unmatched.',NOW() - INTERVAL '50 days'),
-- Tipping Point
((SELECT id FROM books WHERE isbn='978-0316346627'),(SELECT id FROM users WHERE email='arjun@demo.com'),4,'Gladwell at his storytelling best. The case studies are fascinating.',NOW() - INTERVAL '23 days'),
-- Feynman
((SELECT id FROM books WHERE isbn='978-0393316049'),(SELECT id FROM users WHERE email='sneha@demo.com'),5,'Hilarious and inspiring. Feynman was an extraordinary human being.',NOW() - INTERVAL '17 days'),
-- Ego is the Enemy
((SELECT id FROM books WHERE isbn='978-1591847816'),(SELECT id FROM users WHERE email='vikram@demo.com'),4,'Ryan Holiday writes with clarity and conviction. Very applicable.',NOW() - INTERVAL '7 days'),
-- Outliers
((SELECT id FROM books WHERE isbn='978-0316017930'),(SELECT id FROM users WHERE email='priya@demo.com'),4,'The 10,000-hour rule changed how I think about practice and expertise.',NOW() - INTERVAL '26 days'),
-- Obstacle is the Way
((SELECT id FROM books WHERE isbn='978-1591846352'),(SELECT id FROM users WHERE email='rahul@demo.com'),5,'The Stoic mindset in modern language. Read it when you feel stuck.',NOW() - INTERVAL '16 days'),
-- Getting Things Done
((SELECT id FROM books WHERE isbn='978-0143126560'),(SELECT id FROM users WHERE email='arjun@demo.com'),4,'The GTD system takes effort to set up but once running it is transformative.',NOW() - INTERVAL '29 days'),
-- Essentialism
((SELECT id FROM books WHERE isbn='978-0804137386'),(SELECT id FROM users WHERE email='sneha@demo.com'),5,'Less but better. This book helped me say no to the unimportant.',NOW() - INTERVAL '13 days'),
-- Designing Data-Intensive Applications
((SELECT id FROM books WHERE isbn='978-1449373320'),(SELECT id FROM users WHERE email='vikram@demo.com'),5,'The bible for backend engineers. Kleppmann''s writing is exceptional.',NOW() - INTERVAL '6 days'),
((SELECT id FROM books WHERE isbn='978-1449373320'),(SELECT id FROM users WHERE email='rahul@demo.com'),5,'Complex topics explained clearly. Worth every rupee.',NOW() - INTERVAL '4 days'),
-- Fooled by Randomness
((SELECT id FROM books WHERE isbn='978-0812975215'),(SELECT id FROM users WHERE email='arjun@demo.com'),4,'Taleb is provocative and entertaining. Made me humble about my own predictions.',NOW() - INTERVAL '21 days');
