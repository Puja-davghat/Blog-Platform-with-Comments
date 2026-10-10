-- ============================================================
-- INKWELL PLATFORM — PostgreSQL Schema
-- Run: psql $DATABASE_URL -f database/schema.sql
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";   -- for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "citext";     -- case-insensitive email

-- -------------------------------------------------------
-- 1. USERS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(120)  NOT NULL,
  email         CITEXT        NOT NULL UNIQUE,
  password_hash VARCHAR(255)  NOT NULL,
  role          VARCHAR(20)   NOT NULL DEFAULT 'reader'
                CHECK (role IN ('reader','author','admin')),
  avatar        TEXT,                          -- Cloudinary URL
  bio           TEXT          DEFAULT '',
  is_verified   BOOLEAN       DEFAULT FALSE,
  created_at    TIMESTAMPTZ   DEFAULT NOW()
);

CREATE INDEX idx_users_role ON users(role);

-- -------------------------------------------------------
-- 2. PASSWORD RESETS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS password_resets (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token      VARCHAR(255) NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ  NOT NULL,
  created_at TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_pw_reset_token ON password_resets(token);

-- -------------------------------------------------------
-- 3. FOLLOWS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS follows (
  follower_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  author_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (follower_id, author_id),
  CHECK (follower_id <> author_id)
);

-- -------------------------------------------------------
-- 4. CATEGORIES
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
  id   SERIAL      PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  slug VARCHAR(80) NOT NULL UNIQUE
);

-- -------------------------------------------------------
-- 5. POSTS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS posts (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id    UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category_id  INT          REFERENCES categories(id) ON DELETE SET NULL,
  title        VARCHAR(300) NOT NULL,
  slug         VARCHAR(350) NOT NULL UNIQUE,
  content      TEXT         NOT NULL,
  excerpt      VARCHAR(500),
  cover_image  TEXT,                          -- Cloudinary URL
  status       VARCHAR(20)  DEFAULT 'draft'
               CHECK (status IN ('draft','published','rejected')),
  views        INT          DEFAULT 0,
  reading_time INT          DEFAULT 3,       -- minutes
  published_at TIMESTAMPTZ,
  created_at   TIMESTAMPTZ  DEFAULT NOW(),
  updated_at   TIMESTAMPTZ  DEFAULT NOW()
);

CREATE INDEX idx_posts_author   ON posts(author_id);
CREATE INDEX idx_posts_category ON posts(category_id);
CREATE INDEX idx_posts_status   ON posts(status);
CREATE INDEX idx_posts_slug     ON posts(slug);
CREATE INDEX idx_posts_published ON posts(published_at DESC);

-- -------------------------------------------------------
-- 6. TAGS & POST_TAGS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS tags (
  id   SERIAL      PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE,
  slug VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS post_tags (
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  tag_id  INT  NOT NULL REFERENCES tags(id)  ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- -------------------------------------------------------
-- 7. COMMENTS (threaded — parent_id for replies)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS comments (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id   UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  body      TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_comments_post ON comments(post_id);

-- -------------------------------------------------------
-- 8. LIKES
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS likes (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, post_id)
);

-- -------------------------------------------------------
-- 9. BOOKMARKS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookmarks (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, post_id)
);

-- -------------------------------------------------------
-- 10. COURSES
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS courses (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         VARCHAR(200) NOT NULL,
  description   TEXT,
  price         NUMERIC(10,2) NOT NULL DEFAULT 0,
  instructor_id UUID REFERENCES users(id) ON DELETE SET NULL,
  thumbnail     TEXT,
  level         VARCHAR(30) DEFAULT 'beginner'
                CHECK (level IN ('beginner','intermediate','advanced')),
  duration      VARCHAR(50),
  is_published  BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- 11. LESSONS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS lessons (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title     VARCHAR(200) NOT NULL,
  content   TEXT,
  video_url TEXT,
  order_no  INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_lessons_course ON lessons(course_id, order_no);

-- -------------------------------------------------------
-- 12. QUIZ QUESTIONS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS quiz_questions (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  question  TEXT NOT NULL,
  options   JSONB NOT NULL DEFAULT '[]',       -- [{text, isCorrect}]
  order_no  INT DEFAULT 0
);

-- -------------------------------------------------------
-- 13. CERTIFICATES
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS certificates (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  cert_url  TEXT,
  issued_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);

-- -------------------------------------------------------
-- 14. ENROLLMENTS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS enrollments (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id        UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  status           VARCHAR(20) DEFAULT 'active'
                   CHECK (status IN ('active','completed','cancelled')),
  progress_percent INT DEFAULT 0,
  enrolled_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);

-- -------------------------------------------------------
-- 15. LESSON PROGRESS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id    UUID NOT NULL REFERENCES users(id)   ON DELETE CASCADE,
  lesson_id  UUID NOT NULL REFERENCES lessons(id)  ON DELETE CASCADE,
  completed  BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  PRIMARY KEY (user_id, lesson_id)
);

-- -------------------------------------------------------
-- 16. SERVICES
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS services (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         VARCHAR(200) NOT NULL,
  description   TEXT,
  price         NUMERIC(10,2) NOT NULL DEFAULT 0,
  delivery_days INT DEFAULT 7,
  icon          VARCHAR(60),
  is_active     BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- 17. SERVICE ORDERS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS service_orders (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id   UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  writer_id    UUID REFERENCES users(id) ON DELETE SET NULL,
  status       VARCHAR(30) DEFAULT 'pending'
               CHECK (status IN ('pending','in_progress','delivered','completed','cancelled')),
  requirements TEXT,
  delivery_url TEXT,
  due_date     TIMESTAMPTZ,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_service_orders_client ON service_orders(client_id);

-- -------------------------------------------------------
-- 18. PAYMENTS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS payments (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type         VARCHAR(30) NOT NULL CHECK (type IN ('course','service')),
  reference_id UUID NOT NULL,                  -- course_id or service_order_id
  amount       NUMERIC(10,2) NOT NULL,
  currency     VARCHAR(10) DEFAULT 'INR',
  status       VARCHAR(20) DEFAULT 'pending'
               CHECK (status IN ('pending','paid','failed','refunded')),
  gateway_order_id  VARCHAR(255),
  gateway_payment_id VARCHAR(255),
  gateway_signature  VARCHAR(255),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_payments_user ON payments(user_id);

-- -------------------------------------------------------
-- 19. NEWSLETTER SUBSCRIBERS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      CITEXT NOT NULL UNIQUE,
  is_active  BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- 20. CONTACT MESSAGES
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_messages (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       VARCHAR(120) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  phone      VARCHAR(30),
  subject    VARCHAR(300) NOT NULL,
  message    TEXT NOT NULL,
  is_read    BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- 21. FEEDBACK
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS feedback (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES users(id) ON DELETE SET NULL,
  name       VARCHAR(120),
  email      VARCHAR(255),
  rating     INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  message    TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- 22. NOTIFICATIONS
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS notifications (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type      VARCHAR(40),
  message   TEXT NOT NULL,
  link      TEXT,
  is_read   BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);

-- -------------------------------------------------------
-- 23. CHAT MESSAGES (AI chatbot history)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS chat_messages (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id   UUID REFERENCES users(id) ON DELETE SET NULL,
  question  TEXT NOT NULL,
  answer    TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -------------------------------------------------------
-- 24. AUTHOR BADGES
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS badges (
  id    SERIAL PRIMARY KEY,
  name  VARCHAR(60) NOT NULL UNIQUE,
  icon  VARCHAR(60),
  description TEXT
);

CREATE TABLE IF NOT EXISTS user_badges (
  user_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  badge_id INT  NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  awarded_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, badge_id)
);

-- -------------------------------------------------------
-- 25. READING HISTORY (continue reading)
-- -------------------------------------------------------
CREATE TABLE IF NOT EXISTS reading_history (
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id     UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  last_read   TIMESTAMPTZ DEFAULT NOW(),
  scroll_pct  INT DEFAULT 0,
  PRIMARY KEY (user_id, post_id)
);
