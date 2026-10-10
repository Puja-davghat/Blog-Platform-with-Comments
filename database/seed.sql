-- ============================================================
-- INKWELL PLATFORM — Seed Data
-- Run AFTER schema.sql:  psql $DATABASE_URL -f database/seed.sql
-- Default password for all seed users: Inkwell@2026
-- ============================================================

-- -------------------------------------------------------
-- BADGES
-- -------------------------------------------------------
INSERT INTO badges (name, icon, description) VALUES
  ('Top Writer',  'ti-trophy',       'Awarded for exceeding 50 likes across all posts'),
  ('Rising Star', 'ti-star',         'Awarded for publishing 5+ articles'),
  ('100 Likes',   'ti-hearts',       'Reached 100 total likes'),
  ('Mentor',      'ti-school',       'Completed teaching a full course'),
  ('Pioneer',     'ti-rocket',       'One of the first 10 authors on Inkwell')
ON CONFLICT (name) DO NOTHING;

-- -------------------------------------------------------
-- USERS  (1 admin + 3 authors + 1 reader)
-- Password: Inkwell@2026  (bcrypt via pgcrypto)
-- -------------------------------------------------------
INSERT INTO users (id, name, email, password_hash, role, bio, is_verified) VALUES
  (
    'a0000000-0000-0000-0000-000000000001',
    'Inkwell Admin',
    'admin@inkwell.com',
    crypt('Inkwell@2026', gen_salt('bf', 10)),
    'admin',
    'Platform administrator managing Inkwell operations.',
    TRUE
  ),
  (
    'a0000000-0000-0000-0000-000000000002',
    'Puja Davghat',
    'puja@inkwell.com',
    crypt('Inkwell@2026', gen_salt('bf', 10)),
    'author',
    'Technical writer and full-stack developer who loves explaining cloud and database architectures.',
    TRUE
  ),
  (
    'a0000000-0000-0000-0000-000000000003',
    'Kalyani Darekar',
    'kalyani@inkwell.com',
    crypt('Inkwell@2026', gen_salt('bf', 10)),
    'author',
    'UI/UX designer focused on spatial computing layouts, dark theme contrasts, and typography guides.',
    TRUE
  ),
  (
    'a0000000-0000-0000-0000-000000000004',
    'Shreyas Nikam',
    'shreyas@inkwell.com',
    crypt('Inkwell@2026', gen_salt('bf', 10)),
    'author',
    'AI researcher training deep learning classifiers, visual segmentation engines, and NLP tools.',
    TRUE
  ),
  (
    'a0000000-0000-0000-0000-000000000005',
    'Ravi Kumar',
    'ravi@example.com',
    crypt('Inkwell@2026', gen_salt('bf', 10)),
    'reader',
    'Avid tech reader and startup enthusiast.',
    TRUE
  )
ON CONFLICT (email) DO NOTHING;

-- Give pioneer badge to authors
INSERT INTO user_badges (user_id, badge_id)
SELECT u.id, b.id FROM users u, badges b
WHERE u.role = 'author' AND b.name = 'Pioneer'
ON CONFLICT DO NOTHING;

-- -------------------------------------------------------
-- CATEGORIES
-- -------------------------------------------------------
INSERT INTO categories (name, slug) VALUES
  ('Artificial Intelligence', 'artificial-intelligence'),
  ('Web Development',         'web-development'),
  ('Cloud Computing',         'cloud-computing'),
  ('Digital Marketing',       'digital-marketing'),
  ('Career Growth',           'career-growth'),
  ('Cyber Security',          'cyber-security')
ON CONFLICT (slug) DO NOTHING;

-- -------------------------------------------------------
-- TAGS
-- -------------------------------------------------------
INSERT INTO tags (name, slug) VALUES
  ('AI',            'ai'),
  ('Machine Learning','machine-learning'),
  ('JavaScript',    'javascript'),
  ('React',         'react'),
  ('Node.js',       'nodejs'),
  ('CSS',           'css'),
  ('DevOps',        'devops'),
  ('Docker',        'docker'),
  ('SEO',           'seo'),
  ('Startup',       'startup'),
  ('Leadership',    'leadership'),
  ('Security',      'security'),
  ('Cloud',         'cloud'),
  ('PostgreSQL',    'postgresql'),
  ('Python',        'python'),
  ('TypeScript',    'typescript')
ON CONFLICT (slug) DO NOTHING;

-- -------------------------------------------------------
-- POSTS (12 sample posts — all published)
-- -------------------------------------------------------
INSERT INTO posts (id, author_id, category_id, title, slug, content, excerpt, status, views, reading_time, published_at) VALUES
(
  'b0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000002',
  (SELECT id FROM categories WHERE slug='artificial-intelligence'),
  'The Future of Artificial Intelligence',
  'the-future-of-artificial-intelligence',
  E'Artificial Intelligence is shifting from narrow helper scripts into robust multi-agent systems. In the near future, the integration of quantum architectures with deep neural network arrays will allow businesses to make predictive logistics decisions instantly.\n\nOptimizing paths, compiling code, and translating user intent will happen in real-time. The convergence of reinforcement learning and symbolic AI creates systems that can reason about complex problems while learning from experience.\n\n## Key Trends to Watch\n\n**Multi-Agent Collaboration** — Rather than single monolithic models, the future lies in specialized agents collaborating. One agent handles natural language understanding while another manages code generation, and a coordinator orchestrates their efforts.\n\n**Edge AI** — Processing AI workloads on edge devices reduces latency and bandwidth costs. Mobile phones, IoT sensors, and autonomous vehicles will run sophisticated models locally.\n\n**Ethical AI Frameworks** — As AI becomes more powerful, establishing governance frameworks becomes critical. Organizations need transparent model auditing, bias detection, and explainability standards.',
  'AI is shifting from narrow scripts into robust multi-agent systems with quantum architectures.',
  'published', 342, 8,
  '2026-03-01T10:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000002',
  'a0000000-0000-0000-0000-000000000003',
  (SELECT id FROM categories WHERE slug='web-development'),
  'Designing User Experiences for Tomorrow',
  'designing-user-experiences-for-tomorrow',
  E'Great web layouts go beyond choosing vibrant colors. Designing for tomorrow requires a focus on accessibility, responsive clamp typography, and dark-theme contrasts.\n\nUsing translucent cards (glassmorphism) and backdrop filters creates a natural layer hierarchy on the screen, improving eye tracking. Make sure contrasts are at least 4.5:1 to avoid reader eye fatigue.\n\n## The Glassmorphism Revolution\n\nGlassmorphism has become a dominant design trend because it creates depth without heavy shadows. The key principles are:\n\n1. **Frosted glass effect** using `backdrop-filter: blur()`\n2. **Semi-transparent backgrounds** with `rgba()` colors\n3. **Subtle borders** to define card edges\n4. **Multi-layer hierarchy** for visual depth\n\n## Typography Best Practices\n\nUse `clamp()` for fluid typography that scales smoothly between viewport sizes. This eliminates the need for multiple media queries and creates a more natural reading experience.',
  'Designing for tomorrow requires accessibility, responsive typography, and dark-theme contrasts.',
  'published', 218, 6,
  '2026-03-05T11:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000003',
  'a0000000-0000-0000-0000-000000000004',
  (SELECT id FROM categories WHERE slug='artificial-intelligence'),
  'Machine Learning Applications in Business',
  'machine-learning-applications-in-business',
  E'Machine learning is transforming corporate strategy. Using predictive models, businesses can evaluate customer churn risk, optimize supply inventory, and automate manual document indexing.\n\nImplementing data-cleansing pipelines is critical. The accuracy of any predictive neural model depends entirely on the cleanliness of the input streams.\n\n## Real-World Use Cases\n\n**Customer Churn Prediction** — Banks and SaaS companies use gradient boosting models to identify at-risk customers before they leave. Early intervention increases retention by 15-25%.\n\n**Supply Chain Optimization** — Demand forecasting models reduce inventory costs by 20-30% while maintaining service levels. Time-series models like Prophet and LSTM networks handle seasonal patterns effectively.\n\n**Document Classification** — NLP models automatically categorize incoming documents, extract key entities, and route them to appropriate departments, saving thousands of manual hours.',
  'ML is transforming corporate strategy with predictive models for churn, supply chain, and automation.',
  'published', 456, 7,
  '2026-03-09T08:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000004',
  'a0000000-0000-0000-0000-000000000002',
  (SELECT id FROM categories WHERE slug='cloud-computing'),
  'Cloud Computing Best Practices',
  'cloud-computing-best-practices',
  E'Deploying services across multi-cloud setups ensures redundancy and prevents single points of failure. Key practices include setting up automated scaling groups, isolating microservice network gateways, and implementing zero-trust access controls.\n\nCaching static files at CDN edge locations reduces origin server load and speeds up page load times globally.\n\n## Multi-Cloud Strategy\n\nA well-architected multi-cloud strategy involves:\n\n1. **Workload placement** — Choose the right cloud for each workload based on cost, compliance, and performance\n2. **Unified monitoring** — Use tools like Datadog or Grafana Cloud for cross-provider observability\n3. **Infrastructure as Code** — Terraform modules that abstract provider-specific details\n4. **Data sovereignty** — Ensure data residency requirements are met across regions\n\n## Cost Optimization\n\nCloud costs can spiral without governance. Implement auto-scaling policies, use spot/preemptible instances for batch workloads, and right-size instances based on actual utilization metrics.',
  'Multi-cloud setups ensure redundancy with scaling groups, CDN caching, and zero-trust controls.',
  'published', 289, 6,
  '2026-03-14T12:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000005',
  'a0000000-0000-0000-0000-000000000003',
  (SELECT id FROM categories WHERE slug='web-development'),
  'Building Responsive Web Experiences',
  'building-responsive-web-experiences',
  E'A professional blog platform must render beautifully across all screen viewport sizes. Using fluid grid models and media queries allows items to reflow naturally.\n\nTypography should size dynamically using relative units. Disabling non-essential animations on mobile screens saves battery and improves performance.\n\n## CSS Grid vs Flexbox\n\nBoth have their place in modern layouts:\n\n- **CSS Grid** — Best for two-dimensional layouts (rows AND columns). Use for page layouts, card grids, and dashboards.\n- **Flexbox** — Best for one-dimensional layouts. Use for navigation bars, card content alignment, and centering elements.\n\n## Performance on Mobile\n\nMobile-first design is not just about responsive breakpoints. Consider:\n\n1. **Lazy loading** images with `loading="lazy"` attribute\n2. **Reducing JavaScript** payload with code splitting\n3. **Using `prefers-reduced-motion`** media query to disable animations\n4. **Optimizing fonts** with `font-display: swap` and subsetting',
  'Professional platforms must render beautifully across all viewports with fluid grids.',
  'published', 195, 5,
  '2026-03-19T10:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000006',
  'a0000000-0000-0000-0000-000000000004',
  (SELECT id FROM categories WHERE slug='career-growth'),
  'Navigating Career Transitions in Tech',
  'navigating-career-transitions-in-tech',
  E'Pivoting into new specialties requires systematic planning. Upskilling in coding foundations, designing modern stylesheets, and seeking mentorship from domain experts are critical building blocks.\n\nNetworking in technical writing groups and contributing to open-source docs helps build credentials.\n\n## The T-Shaped Developer\n\nThe most successful tech professionals develop T-shaped skills — deep expertise in one area combined with broad knowledge across adjacent domains.\n\n## Building a Portfolio\n\n1. **Open source contributions** — Even small PRs demonstrate collaboration skills\n2. **Technical blogging** — Writing about what you learn solidifies knowledge and attracts opportunities\n3. **Side projects** — Build tools that solve real problems you encounter\n4. **Speaking** — Conference talks and meetup presentations establish authority\n\n## Negotiation Skills\n\nWhen transitioning roles, research market rates thoroughly. Use platforms like Levels.fyi and Glassdoor. Practice articulating your transferable skills in terms of business impact.',
  'Career pivots require systematic planning, upskilling, and strategic networking.',
  'published', 178, 6,
  '2026-03-22T09:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000007',
  'a0000000-0000-0000-0000-000000000002',
  (SELECT id FROM categories WHERE slug='web-development'),
  'Modern Software Engineering Trends',
  'modern-software-engineering-trends',
  E'Software engineering is experiencing a major shift toward edge computing and functional programming paradigms. Writing pure functions and maintaining immutable variables prevents unexpected bugs in high-traffic APIs.\n\nGitOps pipelines, Infrastructure as Code, and serverless compute scaling have made deployments repeatable and easily restorable in emergencies.\n\n## The Rise of Serverless\n\nServerless architectures offer compelling benefits:\n\n- **Zero server management** — Focus on code, not infrastructure\n- **Automatic scaling** — From zero to thousands of concurrent executions\n- **Pay-per-use pricing** — No idle resource costs\n\nHowever, be aware of cold start latency and vendor lock-in risks.\n\n## TypeScript Everywhere\n\nTypeScript adoption continues accelerating. Benefits include compile-time type checking, better IDE support, and self-documenting code. The ecosystem now supports full-stack TypeScript with frameworks like Next.js, Fastify, and Prisma.',
  'Software engineering shifts toward edge computing, serverless, and functional programming.',
  'published', 312, 7,
  '2026-03-25T14:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000008',
  'a0000000-0000-0000-0000-000000000004',
  (SELECT id FROM categories WHERE slug='cyber-security'),
  'Secure Authentication for Modern Web Apps',
  'secure-authentication-for-modern-web-apps',
  E'Securing user sessions is the baseline of software safety. Implement strict password complexity metrics, secure tokens using encrypted storage, and enforce session expiry limits.\n\nHashing user credentials using salted rounds protects accounts from database leak scenarios.\n\n## JWT Best Practices\n\n1. **Short-lived access tokens** (15-30 minutes)\n2. **Refresh token rotation** with single-use tokens\n3. **Store tokens securely** — httpOnly cookies for web apps\n4. **Include only necessary claims** in the payload\n\n## OWASP Top 10 Awareness\n\nEvery developer should understand the OWASP Top 10:\n\n- **Injection** — Always use parameterized queries\n- **Broken Authentication** — Implement MFA where possible\n- **XSS** — Sanitize all user input before rendering\n- **CSRF** — Use anti-CSRF tokens for state-changing operations\n\n## Rate Limiting\n\nProtect sensitive endpoints with rate limiting. Apply stricter limits to login, password reset, and API key generation endpoints.',
  'Secure sessions with strict password policies, JWT tokens, and OWASP-compliant practices.',
  'published', 267, 8,
  '2026-03-28T16:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000009',
  'a0000000-0000-0000-0000-000000000003',
  (SELECT id FROM categories WHERE slug='digital-marketing'),
  'Digital Marketing in the AI Era',
  'digital-marketing-in-the-ai-era',
  E'Modern digital campaigns require a blend of data analytics and automated content creation. Personalization algorithms can segment cohorts in real-time, delivering custom copy to targeted user segments.\n\nMonitoring online sentiment and balancing automated tools with privacy compliance (like GDPR) is the key to building lasting consumer trust.\n\n## AI-Powered Marketing Tools\n\n**Content Generation** — AI can draft blog posts, social media copy, and email campaigns. Human editors refine tone and ensure brand consistency.\n\n**Predictive Analytics** — ML models predict which leads are most likely to convert, enabling sales teams to prioritize effectively.\n\n**Chatbots** — Conversational AI handles customer inquiries 24/7, improving response times and customer satisfaction.\n\n## SEO in 2026\n\nSearch algorithms now prioritize:\n- Content quality and expertise (E-E-A-T)\n- Core Web Vitals performance\n- Mobile-first indexing\n- Structured data and rich snippets',
  'Modern campaigns blend data analytics, AI content creation, and privacy-compliant personalization.',
  'published', 234, 6,
  '2026-04-01T14:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000010',
  'a0000000-0000-0000-0000-000000000002',
  (SELECT id FROM categories WHERE slug='career-growth'),
  'Building a Personal Brand as a Developer',
  'building-a-personal-brand-as-a-developer',
  E'Technical skill alone is not enough in a crowded job market. Developers must write publicly to establish authority. Maintain a professional portfolio and document your coding journey.\n\nWriting technical explanations of complex APIs attracts recruiters and client-service managers alike.\n\n## Your Online Presence\n\n**GitHub Profile** — Pin your best repositories, write clear READMEs, and maintain consistent commit activity.\n\n**Technical Blog** — Publish at least twice a month. Topics can include tutorials, project post-mortems, and industry analysis.\n\n**Social Media** — Share insights on Twitter/X and LinkedIn. Engage with the developer community authentically.\n\n## Speaking at Conferences\n\nStart with local meetups, then progress to regional and national conferences. Prepare well-structured talks with live demos. Record and share your presentations online for wider reach.',
  'Developers must write publicly, build portfolios, and document their coding journey.',
  'published', 156, 5,
  '2026-04-05T11:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000011',
  'a0000000-0000-0000-0000-000000000004',
  (SELECT id FROM categories WHERE slug='artificial-intelligence'),
  'Deep Learning for Visual Segmentation',
  'deep-learning-for-visual-segmentation',
  E'Visual classifiers have advanced beyond simple edge detection. Training deep convolutional networks on semantic layers allows automated systems to outline complex image shapes.\n\nOptimizing learning rate schedulers reduces model training epochs while maintaining high accuracy scores.\n\n## Architecture Choices\n\n**U-Net** — The gold standard for biomedical image segmentation. Its encoder-decoder structure with skip connections preserves spatial information.\n\n**Mask R-CNN** — Extends Faster R-CNN with instance segmentation capabilities. Each detected object gets a pixel-level mask.\n\n**Vision Transformers (ViT)** — Transformers applied to image patches achieve state-of-the-art results on many benchmarks.\n\n## Training Tips\n\n1. **Data augmentation** — Random flips, rotations, and color jittering prevent overfitting\n2. **Transfer learning** — Start from pre-trained ImageNet weights\n3. **Learning rate warmup** — Gradually increase LR to avoid early divergence\n4. **Mixed precision training** — Use FP16 to double throughput on modern GPUs',
  'Deep CNNs enable semantic segmentation with U-Net, Mask R-CNN, and Vision Transformers.',
  'published', 389, 8,
  '2026-04-08T13:00:00Z'
),
(
  'b0000000-0000-0000-0000-000000000012',
  'a0000000-0000-0000-0000-000000000003',
  (SELECT id FROM categories WHERE slug='cloud-computing'),
  'Scaling Containerized Microservices',
  'scaling-containerized-microservices',
  E'Deploying high-availability applications requires container isolation. Dockerizing codebase instances, scripting replica sets in YAML files, and managing routing gates with load balancers prevents system downtime.\n\nSetting up memory resource limits per container prevents memory leakage from crashing node clusters.\n\n## Kubernetes Essentials\n\n**Pods** — The smallest deployable unit. Each pod contains one or more containers.\n\n**Services** — Abstract networking layer providing stable endpoints for pods.\n\n**Deployments** — Declarative updates for pods, managing rollouts and rollbacks.\n\n## Observability Stack\n\nA production-ready observability stack includes:\n\n1. **Metrics** — Prometheus + Grafana for dashboards and alerting\n2. **Logging** — ELK Stack or Loki for centralized log aggregation\n3. **Tracing** — Jaeger or Zipkin for distributed request tracing\n4. **Alerting** — PagerDuty or Opsgenie for incident management\n\n## Blue-Green Deployments\n\nMaintain two identical production environments. Route traffic to the new version only after health checks pass, enabling instant rollback if issues arise.',
  'Container isolation with Docker and Kubernetes ensures high-availability microservice deployments.',
  'published', 278, 7,
  '2026-04-12T14:00:00Z'
)
ON CONFLICT (slug) DO NOTHING;

-- -------------------------------------------------------
-- POST TAGS
-- -------------------------------------------------------
INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000001'::uuid, id FROM tags WHERE slug IN ('ai','machine-learning')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000002'::uuid, id FROM tags WHERE slug IN ('css','javascript')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000003'::uuid, id FROM tags WHERE slug IN ('ai','machine-learning','python')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000004'::uuid, id FROM tags WHERE slug IN ('cloud','devops','docker')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000005'::uuid, id FROM tags WHERE slug IN ('css','javascript','react')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000006'::uuid, id FROM tags WHERE slug IN ('startup','leadership')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000007'::uuid, id FROM tags WHERE slug IN ('nodejs','javascript','devops')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000008'::uuid, id FROM tags WHERE slug IN ('security','nodejs')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000009'::uuid, id FROM tags WHERE slug IN ('seo','ai')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000010'::uuid, id FROM tags WHERE slug IN ('startup','leadership')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000011'::uuid, id FROM tags WHERE slug IN ('ai','machine-learning','python')
ON CONFLICT DO NOTHING;

INSERT INTO post_tags (post_id, tag_id)
SELECT 'b0000000-0000-0000-0000-000000000012'::uuid, id FROM tags WHERE slug IN ('cloud','docker','devops')
ON CONFLICT DO NOTHING;

-- -------------------------------------------------------
-- SAMPLE LIKES & COMMENTS
-- -------------------------------------------------------
INSERT INTO likes (user_id, post_id) VALUES
  ('a0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000001'),
  ('a0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000003'),
  ('a0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000007'),
  ('a0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000001'),
  ('a0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000002'),
  ('a0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000003')
ON CONFLICT DO NOTHING;

INSERT INTO comments (post_id, user_id, body) VALUES
  ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000004', 'Amazing analysis! Multi-agent systems are definitely the way forward.'),
  ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000005', 'Really insightful article. Would love to see more on quantum AI.'),
  ('b0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000002', 'Great overview of practical ML applications in business!'),
  ('b0000000-0000-0000-0000-000000000007', 'a0000000-0000-0000-0000-000000000003', 'Serverless is transforming how we build applications.')
ON CONFLICT DO NOTHING;

-- -------------------------------------------------------
-- COURSES (4 courses with lessons)
-- -------------------------------------------------------
INSERT INTO courses (id, title, description, price, instructor_id, level, duration) VALUES
(
  'c0000000-0000-0000-0000-000000000001',
  'Blog Creation Fundamentals',
  'Learn the essentials of setting up a blog from scratch. Covers HTML/CSS basics, content planning, SEO headings, and publishing workflow. Perfect for absolute beginners who want to start their blogging journey.',
  4999.00,
  'a0000000-0000-0000-0000-000000000002',
  'beginner',
  '2 Months'
),
(
  'c0000000-0000-0000-0000-000000000002',
  'Professional Blogging & SEO',
  'Master advanced typography patterns, SEO keyword research, layout speed optimization, and database-backed comment systems. Build a professional portfolio that attracts readers and search engines.',
  9999.00,
  'a0000000-0000-0000-0000-000000000003',
  'intermediate',
  '4 Months'
),
(
  'c0000000-0000-0000-0000-000000000003',
  'Full-Stack Blog Engineering',
  'Build scalable blog platforms with Node.js, PostgreSQL, JWT auth, serverless APIs, and CI/CD pipelines. This masterclass covers everything from database design to production deployment.',
  14999.00,
  'a0000000-0000-0000-0000-000000000002',
  'advanced',
  '6 Months'
),
(
  'c0000000-0000-0000-0000-000000000004',
  'AI-Powered Content Creation',
  'Harness AI tools for content ideation, writing assistance, SEO optimization, and audience analytics. Learn to use LLMs, image generators, and analytics dashboards to supercharge your content pipeline.',
  12999.00,
  'a0000000-0000-0000-0000-000000000004',
  'intermediate',
  '3 Months'
)
ON CONFLICT DO NOTHING;

-- Lessons for Course 1
INSERT INTO lessons (course_id, title, content, order_no) VALUES
  ('c0000000-0000-0000-0000-000000000001', 'Setting Up Your First Blog', 'Learn how to choose a platform, register a domain, and set up hosting.', 1),
  ('c0000000-0000-0000-0000-000000000001', 'HTML & CSS for Bloggers', 'Understand the building blocks of web pages — headings, paragraphs, images, and basic styling.', 2),
  ('c0000000-0000-0000-0000-000000000001', 'Writing SEO-Friendly Headings', 'Craft titles and headings that rank well on search engines while engaging readers.', 3),
  ('c0000000-0000-0000-0000-000000000001', 'Managing Categories & Tags', 'Organize your content effectively so readers can discover related articles.', 4)
ON CONFLICT DO NOTHING;

-- Lessons for Course 2
INSERT INTO lessons (course_id, title, content, order_no) VALUES
  ('c0000000-0000-0000-0000-000000000002', 'Advanced Typography with Clamp', 'Master fluid typography using CSS clamp() for responsive text scaling.', 1),
  ('c0000000-0000-0000-0000-000000000002', 'Keyword Research Deep Dive', 'Use tools like Ahrefs and Google Search Console to find high-impact keywords.', 2),
  ('c0000000-0000-0000-0000-000000000002', 'Page Speed Optimization', 'Audit and optimize Core Web Vitals for better search rankings.', 3),
  ('c0000000-0000-0000-0000-000000000002', 'Building a Comment System', 'Implement threaded comments with moderation and spam filtering.', 4),
  ('c0000000-0000-0000-0000-000000000002', 'Newsletter Integration', 'Set up email capture forms and automated welcome sequences.', 5)
ON CONFLICT DO NOTHING;

-- Lessons for Course 3
INSERT INTO lessons (course_id, title, content, order_no) VALUES
  ('c0000000-0000-0000-0000-000000000003', 'Database Design with PostgreSQL', 'Design normalized schemas, write migrations, and optimize queries.', 1),
  ('c0000000-0000-0000-0000-000000000003', 'RESTful API with Express', 'Build a complete CRUD API with input validation and error handling.', 2),
  ('c0000000-0000-0000-0000-000000000003', 'JWT Authentication', 'Implement secure login, registration, and role-based access control.', 3),
  ('c0000000-0000-0000-0000-000000000003', 'Serverless Deployment', 'Deploy your blog API on AWS Lambda, Vercel, or Render.', 4),
  ('c0000000-0000-0000-0000-000000000003', 'CI/CD Pipeline Setup', 'Automate testing and deployment with GitHub Actions.', 5),
  ('c0000000-0000-0000-0000-000000000003', 'Performance & Monitoring', 'Set up logging, error tracking, and performance monitoring in production.', 6)
ON CONFLICT DO NOTHING;

-- Lessons for Course 4
INSERT INTO lessons (course_id, title, content, order_no) VALUES
  ('c0000000-0000-0000-0000-000000000004', 'Introduction to AI Writing Tools', 'Overview of ChatGPT, Claude, and other LLMs for content creation.', 1),
  ('c0000000-0000-0000-0000-000000000004', 'Prompt Engineering for Writers', 'Learn to write effective prompts that produce high-quality content.', 2),
  ('c0000000-0000-0000-0000-000000000004', 'AI-Assisted SEO Strategy', 'Use AI to analyze competitors, suggest keywords, and optimize content.', 3),
  ('c0000000-0000-0000-0000-000000000004', 'Building an AI Content Pipeline', 'Integrate AI tools into your editorial workflow for maximum efficiency.', 4)
ON CONFLICT DO NOTHING;

-- Quiz questions for Course 1
INSERT INTO quiz_questions (course_id, question, options, order_no) VALUES
  ('c0000000-0000-0000-0000-000000000001', 'What does HTML stand for?',
   '[{"text":"Hyper Text Markup Language","isCorrect":true},{"text":"High Tech Modern Language","isCorrect":false},{"text":"Hyper Transfer Markup Language","isCorrect":false}]', 1),
  ('c0000000-0000-0000-0000-000000000001', 'Which CSS property controls text size?',
   '[{"text":"font-size","isCorrect":true},{"text":"text-size","isCorrect":false},{"text":"font-weight","isCorrect":false}]', 2)
ON CONFLICT DO NOTHING;

-- -------------------------------------------------------
-- SERVICES (4 services)
-- -------------------------------------------------------
INSERT INTO services (id, title, description, price, delivery_days, icon) VALUES
(
  'd0000000-0000-0000-0000-000000000001',
  'Blog Writing',
  'High-quality professional articles customized to your target audience. Includes research, SEO optimization, and two rounds of revisions.',
  4999.00, 5, 'ti-ballpen'
),
(
  'd0000000-0000-0000-0000-000000000002',
  'SEO Optimization',
  'Complete SEO audit and optimization including keyword mapping, meta tags, page speed improvements, and structured data implementation.',
  9999.00, 10, 'ti-seo'
),
(
  'd0000000-0000-0000-0000-000000000003',
  'Content Strategy',
  'Develop a comprehensive content calendar, editorial guidelines, and distribution strategy tailored to your brand voice and target audience.',
  14999.00, 14, 'ti-presentation'
),
(
  'd0000000-0000-0000-0000-000000000004',
  'Web Development',
  'Custom responsive blog platform with modern design, dark mode, CMS integration, and deployment. Built with the latest web technologies.',
  24999.00, 21, 'ti-code'
)
ON CONFLICT DO NOTHING;

-- -------------------------------------------------------
-- NEWSLETTER SUBSCRIBERS (sample)
-- -------------------------------------------------------
INSERT INTO newsletter_subscribers (email) VALUES
  ('reader1@example.com'),
  ('reader2@example.com'),
  ('techfan@example.com')
ON CONFLICT (email) DO NOTHING;
