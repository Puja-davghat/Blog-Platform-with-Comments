// Global State
let state = {
  view: 'home', // 'home', 'blogs', 'categories', 'services', 'courses', 'about', 'contact', 'feedback', 'login', 'register', 'dashboard', 'read', 'write', 'edit'
  currentUser: null,
  activeHeroSlide: 0,
  activeTestimonialSlide: 0,
  theme: 'light',
  searchQuery: '',
  selectedCategory: 'All',
  selectedAuthor: 'All',
  activeArticleId: null,
  selectedRating: 5,
  mobileMenuOpen: false,
  dashTab: 'profile', // 'profile', 'posts', 'bookmarks', 'enrollments'
  enrollments: [], // list of enrolled courses
  bookmarks: [], // list of bookmarked post IDs
  posts: [] // fetched from server
};

// Seed 8 Leaders Slide Data
const leadersSlides = [
  { 
    name: 'Dr. A. P. J. Abdul Kalam', 
    role: 'Inspirational Leader / Aerospace Pioneer', 
    desc: 'Renowned aerospace engineer, scientist, and the 11th President of India who inspired millions with his vision of technology and development.',
    initials: 'AK',
    avatarGradient: 'linear-gradient(135deg, #ff4e88, #5d3fd3)'
  },
  { 
    name: 'Ratan Tata', 
    role: 'Successful Entrepreneur / Philanthropist', 
    desc: 'Former Chairman of Tata Sons, respected global business leader, and philanthropist who elevated Indian enterprise on the world stage.',
    initials: 'RT',
    avatarGradient: 'linear-gradient(135deg, #ff9f43, #ff4e88)'
  },
  { 
    name: 'Sundar Pichai', 
    role: 'Global Technology Leader', 
    desc: 'CEO of Alphabet and Google, leading digital innovation, cloud computing transitions, and global artificial intelligence models.',
    initials: 'SP',
    avatarGradient: 'linear-gradient(135deg, #00d2ff, #0066ff)'
  },
  { 
    name: 'Gita Gopinath', 
    role: 'Education & Economics Leader', 
    desc: 'First Deputy Managing Director of the IMF, academic economist, and international education advocate championing financial security.',
    initials: 'GG',
    avatarGradient: 'linear-gradient(135deg, #10b981, #00f0ff)'
  },
  { 
    name: 'Sudha Murty', 
    role: 'Inspirational Author & Philanthropist', 
    desc: 'Author, former Chairperson of Infosys Foundation, and education reformer who pioneered public library networks across India.',
    initials: 'SM',
    avatarGradient: 'linear-gradient(135deg, #ec4899, #f43f5e)'
  },
  { 
    name: 'Azim Premji', 
    role: 'IT Industry Pioneer & Philanthropist', 
    desc: 'Founder of Wipro Limited, business tycoon, and philanthropist who donated billions to upgrade primary education systems in India.',
    initials: 'AP',
    avatarGradient: 'linear-gradient(135deg, #8c72f8, #5d3fd3)'
  },
  { 
    name: 'Kiran Mazumdar-Shaw', 
    role: 'Biotech Entrepreneur & Leader', 
    desc: 'Executive Chairperson of Biocon, biotech pioneer, and advocate for women empowerment and affordable healthcare innovation.',
    initials: 'KS',
    avatarGradient: 'linear-gradient(135deg, #f43f5e, #ff8da1)'
  },
  { 
    name: 'E. Sreedharan', 
    role: 'Metroman Engineering Leader', 
    desc: 'Respected civil engineer known as Metroman of India, who revolutionized public transportation through Konkan Railway and Delhi Metro.',
    initials: 'ES',
    avatarGradient: 'linear-gradient(135deg, #f59e0b, #e01a7a)'
  }
];

// Seed 8 Authors
const authorsData = [
  { id: 'a_puja', name: 'Puja Davghat', bio: 'Technical writer and full-stack developer who loves explaining cloud and database architectures.', avatar: 'PD', count: 3, avClass: 'avatar-a' },
  { id: 'a_kalyani', name: 'Kalyani Darekar', bio: 'UI/UX designer focused on spatial computing layouts, dark theme contrasts, and typography guides.', avatar: 'KD', count: 3, avClass: 'avatar-b' },
  { id: 'a_sanskar', name: 'Sanskar Dumbare', bio: 'Software engineer specializing in compilers, functional programming, and API routes.', avatar: 'SD', count: 2, avClass: 'avatar-c' },
  { id: 'a_nilam', name: 'Nilam Bhapkar', bio: 'Content specialist focusing on corporate marketing strategies, growth cycles, and remote work balance.', avatar: 'NB', count: 2, avClass: 'avatar-d' },
  { id: 'a_shreyas', name: 'Shreyas Nikam', bio: 'AI researcher training deep learning classifiers, visual segmentation engines, and NLP tools.', avatar: 'SN', count: 3, avClass: 'avatar-a' },
  { id: 'a_mangesh', name: 'Mangesh Kanase', bio: 'Cloud architect scaling global container clusters, edge load balancers, and multi-cloud setups.', avatar: 'MK', count: 2, avClass: 'avatar-b' },
  { id: 'a_omkar', name: 'Omkar Deshmukh', bio: 'DevOps engineer automating deployment pipelines, IaC scripting, and metric monitors.', avatar: 'OD', count: 2, avClass: 'avatar-c' },
  { id: 'a_janhvi', name: 'Janhvi Birajdar', bio: 'Business strategist modeling requirements, user journey maps, and digital transitions.', avatar: 'JB', count: 3, avClass: 'avatar-d' }
];

// Seed 8 Core Services
const servicesData = [
  { title: 'Blog Writing', icon: 'ti-ballpen', price: '₹4,999', period: 'per blog', desc: 'High-quality professional articles customized to your target audience.' },
  { title: 'Content Creation', icon: 'ti-clipboard', price: '₹14,999', period: 'per pack', desc: 'Engaging newsletters, guide books, and landing copies for brands.' },
  { title: 'SEO Optimization', icon: 'ti-seo', price: '₹9,999', period: 'per month', desc: 'Keyword mapping, fluid layout speed enhancements, and metadata audits.' },
  { title: 'Digital Marketing', icon: 'ti-brand-meta', price: '₹19,999', period: 'per month', desc: 'Targeted ad copy, social segmentations, and user click analytics.' },
  { title: 'Web Development', icon: 'ti-code', price: '₹24,999', period: 'flat fee', desc: 'Building responsive, fast, and SEO-friendly SPA blog platforms.' },
  { title: 'Technical Writing', icon: 'ti-file-description', price: '₹7,999', period: 'per document', desc: 'Clear API documentation, database blueprints, and cloud setup logs.' },
  { title: 'Content Strategy', icon: 'ti-presentation', price: '₹12,999', period: 'flat fee', desc: 'Establishing tone of voice guidelines and monthly publication calendars.' },
  { title: 'Branding Solutions', icon: 'ti-layout-grid', price: '₹15,000', period: 'flat fee', desc: 'Designing modern typography, light/dark mode color palettes, and logos.' }
];

// Seed 3 Courses
const coursesData = [
  {
    id: 'course_1',
    title: 'Blog Creation Beginner',
    duration: '2 Months',
    price: '₹4,999',
    curriculum: ['Setting up a static blog platform', 'Basic HTML/CSS layouts', 'Writing SEO headings', 'Managing categories and tags'],
    benefits: ['Certificate of Completion', '5 Seed templates', '1-on-1 outline feedback']
  },
  {
    id: 'course_2',
    title: 'Professional Blogging',
    duration: '5 Months',
    price: '₹9,999',
    curriculum: ['Advanced fluid typography clamp patterns', 'SEO keyword research tools', 'Auditing layout speed metrics', 'Managing database comments collections'],
    benefits: ['Professional Certification', 'Newsletter integration packs', 'Direct author interviews']
  },
  {
    id: 'course_3',
    title: 'Advanced Blogging Masterclass',
    duration: '6 Months',
    price: '₹14,999',
    curriculum: ['Scaling high-traffic serverless APIs', 'JWT authorization layers', 'Connecting replica set cluster databases', 'CI/CD deployment loops for sites'],
    benefits: ['Expert Guild Certificate', 'Developer tools package', 'Job referral options']
  }
];

// Seed 20 Blog Posts (Fallback Database)
const seedBlogsData = [
  {
    _id: 'p_1',
    authorId: 'a_puja',
    title: 'The Future of Artificial Intelligence',
    body: 'Artificial Intelligence is shifting from narrow helper scripts into robust multi-agent systems. In the near future, the integration of quantum architectures with deep neural network arrays will allow businesses to make predictive logistics decisions instantly.\n\nOptimizing paths, compiling code, and translating user intent will happen in real-time. Puja Davghat is researching cognitive layers that interface with cloud edge APIs, providing zero-latency processing capabilities.',
    category: 'Artificial Intelligence',
    tags: ['AI', 'Neural Networks', 'Future'],
    createdAt: '2026-03-01T10:00:00Z',
    readTime: '6 Min',
    likes: ['visitor_1', 'visitor_2'],
    comments: [
      { author: 'Shreyas Nikam', text: 'Amazing analysis! Multi-agent systems are definitely the way forward.', date: '2026-03-01T15:00:00Z' }
    ]
  },
  {
    _id: 'p_2',
    authorId: 'a_kalyani',
    title: 'Designing User Experiences for Tomorrow',
    body: 'Great web layouts go beyond choosing vibrant colors. Designing for tomorrow requires a focus on accessibility (a11y), responsive clamp typography, and dark-theme contrasts.\n\nKalyani Darekar highlights that using translucent cards (glassmorphism) and backdrop filters creates a natural layer hierarchy on the screen, improving eye tracking. Make sure contrasts are at least 4.5:1 to avoid reader eye fatigue.',
    category: 'Technology Trends',
    tags: ['UI/UX', 'Design', 'A11y'],
    createdAt: '2026-03-03T11:00:00Z',
    readTime: '5 Min',
    likes: ['visitor_3'],
    comments: []
  },
  {
    _id: 'p_3',
    authorId: 'a_sanskar',
    title: 'Modern Software Engineering Trends',
    body: 'Software engineering is experiencing a major shift toward edge computing and functional programming paradigms. Writing pure functions and maintaining immutable variables prevents unexpected bugs in high-traffic APIs.\n\nSanskar Dumbare explores how GitOps pipelines, Infrastructure as Code, and serverless compute scaling have made deployments repeatable and easily restorable in emergencies.',
    category: 'Web Development',
    tags: ['Coding', 'Software', 'DevOps'],
    createdAt: '2026-03-05T09:00:00Z',
    readTime: '8 Min',
    likes: ['visitor_1', 'visitor_3', 'visitor_4'],
    comments: []
  },
  {
    _id: 'p_4',
    authorId: 'a_nilam',
    title: 'Digital Marketing in the AI Era',
    body: 'Modern digital campaigns require a blend of data analytics and automated content creation. Personalization algorithms can segment cohorts in real-time, delivering custom copy to targeted user segments.\n\nNilam Bhapkar highlights the value of monitoring online sentiment. Balancing automated tools with privacy compliance (like GDPR) is the key to building lasting consumer trust.',
    category: 'Digital Marketing',
    tags: ['Marketing', 'SEO', 'Analytics'],
    createdAt: '2026-03-07T14:00:00Z',
    readTime: '5 Min',
    likes: ['visitor_2'],
    comments: []
  },
  {
    _id: 'p_5',
    authorId: 'a_shreyas',
    title: 'Machine Learning Applications in Business',
    body: 'Machine learning is transforming corporate strategy. Using predictive models, businesses can evaluate customer churn risk, optimize supply inventory, and automate manual document indexing.\n\nShreyas Nikam emphasizes that implementing data-cleansing pipelines is critical. The accuracy of any predictive neural model depends entirely on the cleanliness of the input streams.',
    category: 'Startup Success Stories',
    tags: ['ML', 'Business', 'Prediction'],
    createdAt: '2026-03-09T08:00:00Z',
    readTime: '7 Min',
    likes: ['visitor_1', 'visitor_4', 'visitor_5'],
    comments: []
  },
  {
    _id: 'p_6',
    authorId: 'a_mangesh',
    title: 'Cloud Computing Best Practices',
    body: 'Deploying services across multi-cloud setups ensures redundancy and prevents single points of failure. Key practices include setting up automated scaling groups, isolating microservice network gateways, and implementing zero-trust access controls.\n\nMangesh Kanase writes that caching static files at CDN edge locations reduces origin server load and speeds up page load times globally.',
    category: 'Cloud Computing',
    tags: ['Cloud', 'Kubernetes', 'AWS'],
    createdAt: '2026-03-11T12:00:00Z',
    readTime: '6 Min',
    likes: ['visitor_2', 'visitor_6'],
    comments: []
  },
  {
    _id: 'p_7',
    authorId: 'a_omkar',
    title: 'DevOps and Continuous Delivery',
    body: 'DevOps builds a culture of continuous deployment and optimization. Automating CI/CD integration loops ensures that every commit is linted, compiled, and tested before staging.\n\nOmkar Deshmukh discusses how Infrastructure as Code (IaC) allows developers to version network configurations, ensuring staging environments perfectly mirror production.',
    category: 'Cyber Security',
    tags: ['DevOps', 'CI/CD', 'GitOps'],
    createdAt: '2026-03-13T16:00:00Z',
    readTime: '8 Min',
    likes: ['visitor_3', 'visitor_5'],
    comments: []
  },
  {
    _id: 'p_8',
    authorId: 'a_janhvi',
    title: 'Business Analysis in Digital Transformation',
    body: 'Digital transformation goes beyond adding new tools; it requires aligning technology with corporate deliverables. Business analysts connect operational leaders with development teams.\n\nJanhvi Birajdar maps user journeys, identifies process bottlenecks, and defines clear KPI targets to ensure new applications actually drive company growth.',
    category: 'Future of Education',
    tags: ['Business', 'Analysis', 'KPI'],
    createdAt: '2026-03-15T13:00:00Z',
    readTime: '5 Min',
    likes: ['visitor_1', 'visitor_6'],
    comments: []
  },
  {
    _id: 'p_9',
    authorId: 'a_puja',
    title: 'Future Technologies Reshaping Industries',
    body: 'Beyond AI, clean energy fusion, autonomous delivery drones, and IoT sensors are reshaping heavy industries. Blockchains are securing global supply tracking keys.\n\nPuja Davghat explores how teams that integrate these tools will lead the next decade of automation. Investing in digital upskilling is essential for future engineering teams.',
    category: 'Technology Trends',
    tags: ['Future Tech', 'Automation', 'IoT'],
    createdAt: '2026-03-17T11:00:00Z',
    readTime: '6 Min',
    likes: ['visitor_4', 'visitor_6'],
    comments: []
  },
  {
    _id: 'p_10',
    authorId: 'a_kalyani',
    title: 'Building Responsive Web Experiences',
    body: 'A professional blog platform must render beautifully across all screen viewport sizes. Using fluid grid models and media queries allows items to reflow naturally.\n\nKalyani Darekar notes that typography should size dynamically using relative units. Disabling non-essential animations on mobile screens saves battery and improves performance.',
    category: 'Web Development',
    tags: ['CSS', 'Web Dev', 'Responsive'],
    createdAt: '2026-03-19T10:00:00Z',
    readTime: '5 Min',
    likes: ['visitor_2', 'visitor_5'],
    comments: []
  },
  {
    _id: 'p_11',
    authorId: 'a_nilam',
    title: 'Navigating Career Transitions in Tech',
    body: 'Pivoting into new specialties requires systematic planning. Upskilling in coding foundations, designing modern stylesheets, and seeking mentorship from domain experts are critical building blocks.\n\nNilam Bhapkar highlights the value of networking in technical writing groups and contributing to open-source docs to build credentials.',
    category: 'Career Growth',
    tags: ['Career', 'Upskilling', 'Tech'],
    createdAt: '2026-03-21T09:00:00Z',
    readTime: '6 Min',
    likes: ['visitor_1', 'visitor_4'],
    comments: []
  },
  {
    _id: 'p_12',
    authorId: 'a_mangesh',
    title: 'Scaling Containerized Microservices',
    body: 'Deploying high-availability applications requires container isolation. Dockerizing codebase instances, scripting replica sets in YAML files, and managing routing gates with load balancers prevents system downtime.\n\nMangesh Kanase writes that setting up memory resource limits per container prevents memory leakage from crashing node clusters.',
    category: 'Cloud Computing',
    tags: ['Kubernetes', 'Docker', 'DevOps'],
    createdAt: '2026-03-23T14:00:00Z',
    readTime: '7 Min',
    likes: ['visitor_3', 'visitor_6'],
    comments: []
  },
  {
    _id: 'p_13',
    authorId: 'a_sanskar',
    title: 'Building a High-Performance Compiler',
    body: 'Writing compilers demands extreme resource discipline. Tokenizing input scripts into abstract syntax trees (AST) and parsing structures without recursion saves stack memory.\n\nSanskar Dumbare demonstrates how static semantic analysis catches variable typing mismatches before bytecode compilation loops begin.',
    category: 'Web Development',
    tags: ['Compilers', 'JavaScript', 'Parsing'],
    createdAt: '2026-03-25T11:00:00Z',
    readTime: '9 Min',
    likes: ['visitor_2', 'visitor_4'],
    comments: []
  },
  {
    _id: 'p_14',
    authorId: 'a_omkar',
    title: 'Secure Authentication for Modern Web Apps',
    body: 'Securing user sessions is the baseline of software safety. Implement strict password complexity metrics, secure tokens using encrypted localStorage arrays, and enforce session expiry limits.\n\nOmkar Deshmukh advises that hashing user credentials using salted rounds protects accounts from database leak scenarios.',
    category: 'Cyber Security',
    tags: ['Auth', 'Security', 'Web Dev'],
    createdAt: '2026-03-27T16:00:00Z',
    readTime: '8 Min',
    likes: ['visitor_5', 'visitor_6'],
    comments: []
  },
  {
    _id: 'p_15',
    authorId: 'a_janhvi',
    title: 'Women Leading Biotech Innovation',
    body: 'Biomedical engineering has seen a massive surge of female leadership. Breakthroughs in enzyme synthesis and diagnostic array automation are driving global therapeutic delivery.\n\nJanhvi Birajdar discusses how mentorship programs in research universities help women establish biotech startups and secure seed capital.',
    category: 'Women Empowerment',
    tags: ['Biotech', 'Leadership', 'Science'],
    createdAt: '2026-03-29T10:00:00Z',
    readTime: '6 Min',
    likes: ['visitor_1', 'visitor_3'],
    comments: []
  },
  {
    _id: 'p_16',
    authorId: 'a_shreyas',
    title: 'Deep Learning for Visual Segmentation',
    body: 'Visual classifiers have advanced beyond simple edge detection. Training deep convolutional networks on semantic layers allows automated systems to outline complex image shapes.\n\nShreyas Nikam analyzes how optimizing learning rate schedulers reduces model training epochs while maintaining high accuracy scores.',
    category: 'Artificial Intelligence',
    tags: ['Deep Learning', 'Vision', 'ML'],
    createdAt: '2026-03-31T13:00:00Z',
    readTime: '8 Min',
    likes: ['visitor_2', 'visitor_5'],
    comments: []
  },
  {
    _id: 'p_17',
    authorId: 'a_puja',
    title: 'Building a Personal Brand as a Developer',
    body: 'Technical skill alone is not enough in a crowded job market. Developers must write publicly to establish authority. Maintain a professional portfolio and document your coding journey.\n\nPuja Davghat sharing that writing technical explanations of complex APIs attracts recruiters and client-service managers alike.',
    category: 'Career Growth',
    tags: ['Branding', 'Developer', 'Writing'],
    createdAt: '2026-04-02T11:00:00Z',
    readTime: '5 Min',
    likes: ['visitor_4', 'visitor_6'],
    comments: []
  },
  {
    _id: 'p_18',
    authorId: 'a_kalyani',
    title: 'Creating Intuitive Glassmorphism Design Kits',
    body: 'Translucent designs depend heavily on styling details. Always use high-contrast text against blurred backgrounds, set border borders using semitransparent white variables, and add subtle gradients.\n\nKalyani Darekar warns that disabling heavy filters on slow browsers ensures smooth scrolling metrics across low-spec phones.',
    category: 'Technology Trends',
    tags: ['CSS', 'Design', 'Glassmorphism'],
    createdAt: '2026-04-04T09:00:00Z',
    readTime: '6 Min',
    likes: ['visitor_1', 'visitor_5'],
    comments: []
  },
  {
    _id: 'p_19',
    authorId: 'a_shreyas',
    title: 'How to Scale a Tech Startup in India',
    body: 'Indian startup ecosystems offer unique growth paths. Identifying clear product-market fit in local languages, optimizing operations, and scaling infrastructure affordably are key milestones.\n\nShreyas Nikam outlines the regulatory compliance steps and angel investment paths essential for young engineering founders.',
    category: 'Startup Success Stories',
    tags: ['Startup', 'India', 'Business'],
    createdAt: '2026-04-06T15:00:00Z',
    readTime: '7 Min',
    likes: ['visitor_3', 'visitor_4'],
    comments: []
  },
  {
    _id: 'p_20',
    authorId: 'a_janhvi',
    title: 'The Role of Education Reform in Digital Literacy',
    body: 'Equipping schools with modern computer labs is just the beginning. The core of digital literacy lies in interactive curricula that teach logical problem-solving and styling concepts.\n\nJanhvi Birajdar highlights how local community mentoring circles bridge the technical knowledge gap for underrepresented student cohorts.',
    category: 'Future of Education',
    tags: ['Education', 'Literacy', 'Coding'],
    createdAt: '2026-04-08T12:00:00Z',
    readTime: '6 Min',
    likes: ['visitor_2', 'visitor_6'],
    comments: []
  }
];

// Seed 6 Testimonials
const testimonialsData = [
  { name: 'Aditya Birla', company: 'Birla Technologies', rating: 5, text: 'Inkwell\'s SEO services optimized our organic search paths. Traffic grew by 35% in three months!' },
  { name: 'Dr. Rajiv Sen', company: 'EduIndia Foundation', rating: 5, text: 'The blogging courses are outstanding. The curriculum is clear, and the certificate helped our team build their credentials.' },
  { name: 'Shreya Roy', company: 'Startup Launchpad', rating: 5, text: 'Puja\'s Web Development service delivered a responsive, glassmorphic layout that immediately impressed our investors.' },
  { name: 'Devendra Joshi', company: 'TechSolutions Mumbai', rating: 5, text: 'Excellent Content Strategy support. The monthly calendars they outline saved us valuable planning time.' },
  { name: 'Nisha Gupta', company: 'Biotech India', rating: 5, text: 'Kalyani\'s UI/UX branding helped us align our dark mode color palettes perfectly. Highly recommended!' },
  { name: 'Aman Preet', company: 'Delhi Cloud Systems', rating: 5, text: 'The DevOps and CI/CD blueprints Omkar set up reduced our deployment errors to zero. Professional team.' }
];

// --- APP INITIALIZER ---
document.addEventListener('DOMContentLoaded', () => {
  initApp();
  startAutoSliders();
});

async function initApp() {
  // Load user session from LocalStorage
  const savedUser = localStorage.getItem('inkwell_session');
  if (savedUser) {
    state.currentUser = JSON.parse(savedUser);
  }

  // Fetch posts from backend API
  try {
    const res = await fetch('/api/posts');
    if (res.ok) {
      state.posts = await res.json();
    } else {
      console.warn('API error fetching posts. Falling back to static seed data.');
      state.posts = seedBlogsData;
    }
  } catch (err) {
    console.error('Connection error fetching posts:', err);
    state.posts = seedBlogsData;
  }

  // Fetch user specific bookmarks & enrollments if user logged in
  if (state.currentUser) {
    try {
      const bRes = await fetch(`/api/users/${state.currentUser.username}/bookmarks`);
      if (bRes.ok) state.bookmarks = await bRes.json();

      const eRes = await fetch(`/api/users/${state.currentUser.username}/enrollments`);
      if (eRes.ok) state.enrollments = await eRes.json();
    } catch (err) {
      console.error('Error fetching user data from backend:', err);
      // Fallback
      state.bookmarks = JSON.parse(localStorage.getItem(`bookmarks_${state.currentUser.username}`) || '[]');
      state.enrollments = JSON.parse(localStorage.getItem(`enrollments_${state.currentUser.username}`) || '[]');
    }
  }

  initTheme();
  renderFooterLists();
  navigate('home');
}

// Render dynamic footer lists
function renderFooterLists() {
  const catsList = document.getElementById('footer-categories-list');
  const authsList = document.getElementById('footer-authors-list');
  if (catsList) {
    catsList.innerHTML = [...new Set(state.posts.map(p => p.category))].slice(0, 5).map(c => `
      <li onclick="navigate('categories'); filterCategory('${c}')">${c}</li>
    `).join('');
  }
  if (authsList) {
    authsList.innerHTML = authorsData.slice(0, 5).map(a => `
      <li onclick="navigate('blogs'); filterAuthor('${a.id}')">${a.name}</li>
    `).join('');
  }
}

// --- THEME STATE CONTROL ---
function initTheme() {
  const saved = localStorage.getItem('inkwell_theme') || 'light';
  state.theme = saved;
  document.body.className = saved === 'dark' ? 'dark-theme' : 'light-theme';
  updateThemeIcon();
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('inkwell_theme', state.theme);
  document.body.className = state.theme === 'dark' ? 'dark-theme' : 'light-theme';
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.className = state.theme === 'dark' ? 'ti ti-moon' : 'ti ti-sun';
  }
}

// --- AUTO SLIDERS TIMER ---
let heroSliderInterval, testimonialSliderInterval;
function startAutoSliders() {
  clearInterval(heroSliderInterval);
  clearInterval(testimonialSliderInterval);

  heroSliderInterval = setInterval(() => {
    state.activeHeroSlide = (state.activeHeroSlide + 1) % leadersSlides.length;
    updateHeroSliderUI();
  }, 5000);

  testimonialSliderInterval = setInterval(() => {
    state.activeTestimonialSlide = (state.activeTestimonialSlide + 1) % testimonialsData.length;
    updateTestimonialSliderUI();
  }, 6000);
}

// --- NAVIGATION & ROUTER ---
function navigate(viewName, extraId = null) {
  state.view = viewName;
  state.activeArticleId = extraId;

  // Update navbar items active states
  const menuItems = ['home', 'blogs', 'categories', 'services', 'courses', 'about', 'contact', 'feedback'];
  menuItems.forEach(item => {
    const el = document.getElementById(`nav-${item}`);
    if (el) {
      if (item === viewName) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    }
  });

  renderView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
  const nav = document.getElementById('mobile-nav');
  const icon = document.getElementById('mobile-menu-icon');
  if (!nav) return;

  state.mobileMenuOpen = !state.mobileMenuOpen;
  if (state.mobileMenuOpen) {
    nav.style.display = 'block';
    icon.className = 'ti ti-x';
  } else {
    nav.style.display = 'none';
    icon.className = 'ti ti-menu-2';
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- VIEW GENERATORS ---
function renderView() {
  const root = document.getElementById('root');
  if (!root) return;

  if (state.view === 'blogs') {
    root.innerHTML = blogsHTML();
    renderBlogsList();
  } else if (state.view === 'categories') {
    root.innerHTML = categoriesHTML();
    renderBlogsList();
  } else if (state.view === 'services') {
    root.innerHTML = servicesHTML();
  } else if (state.view === 'courses') {
    root.innerHTML = coursesHTML();
  } else if (state.view === 'about') {
    root.innerHTML = aboutHTML();
    setTimeout(() => {
      const statsSection = document.getElementById('about-stats-container');
      if (statsSection && !statsSection.dataset.animated) {
        animateCounters();
        statsSection.dataset.animated = 'true';
      }
    }, 200);
  } else if (state.view === 'contact') {
    root.innerHTML = contactHTML();
  } else if (state.view === 'feedback') {
    root.innerHTML = feedbackHTML();
    updateStarRatingUI();
  } else if (state.view === 'login') {
    root.innerHTML = loginHTML();
    const rem = localStorage.getItem('inkwell_remember');
    if (rem) {
      const el = document.getElementById('l-email');
      if (el) el.value = rem;
      const chk = document.getElementById('remember-me');
      if (chk) chk.checked = true;
    }
  } else if (state.view === 'register') {
    root.innerHTML = registerHTML();
    bindPasswordStrengthValidator();
  } else if (state.view === 'dashboard') {
    root.innerHTML = dashboardHTML();
    renderDashboardTab();
  } else if (state.view === 'read') {
    root.innerHTML = readHTML();
    renderCommentsSection();
  } else if (state.view === 'write' || state.view === 'edit') {
    root.innerHTML = editorHTML();
  } else {
    root.innerHTML = homeHTML();
    updateHeroSliderUI();
    updateTestimonialSliderUI();
  }

  updateHeaderAuthCTAs();
  initScrollAnimations();
}

function initScrollAnimations() {
  const selectors = [
    '.glass-card', '.blog-card', '.hero-banner', '.slider-wrapper', 
    '.home-section-title', 'form', '.about-intro', '.about-vision-card', 
    '.about-story-row', '.service-card', '.course-card', '.contact-grid', 
    '.feedback-container', '.blogs-grid', '.comments-section', '.article-read-container'
  ];
  
  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.classList.add('animate-on-scroll');
    });
  });

  document.querySelectorAll('#root h2, #root h3, #root p:not(.slide-desc):not(.hero-desc)').forEach(el => {
    if (!el.closest('.blog-card') && !el.closest('.glass-card') && !el.closest('.service-card') && !el.closest('.course-card') && !el.closest('.leader-avatar-card')) {
      el.classList.add('animate-on-scroll');
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.08
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appeared');
      } else {
        entry.target.classList.remove('appeared');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

function updateHeaderAuthCTAs() {
  const ctas = document.getElementById('nav-auth-ctas');
  const mob = document.getElementById('mobile-auth-container');
  if (!ctas) return;

  if (state.currentUser) {
    const html = `
      <button class="btn btn-primary btn-sm" onclick="navigate('dashboard')"><i class="ti ti-dashboard"></i> Dashboard</button>
      <button class="btn btn-sm" onclick="logout()"><i class="ti ti-logout"></i> Logout</button>
    `;
    ctas.innerHTML = html;
    if (mob) mob.innerHTML = `<button class="btn btn-primary w100" onclick="navigate('dashboard'); toggleMobileMenu()">Dashboard</button> <button class="btn w100" style="margin-top:8px" onclick="logout(); toggleMobileMenu()">Logout</button>`;
  } else {
    const html = `
      <button class="btn btn-sm btn-primary" onclick="navigate('login')"><i class="ti ti-login"></i> Login</button>
    `;
    ctas.innerHTML = html;
    if (mob) mob.innerHTML = `<button class="btn btn-primary w100" onclick="navigate('login'); toggleMobileMenu()">Login</button>`;
  }
}

// --- HOME VIEW TEMPLATE ---
function homeHTML() {
  const sorted = [...state.posts].sort((a,b) => (b.likes || []).length - (a.likes || []).length);
  const featured = sorted[0] || seedBlogsData[0];
  const authorCleanId = featured.authorId.replace('a_', '');
  const featuredAuthor = authorsData.find(a => a.id.replace('a_', '') === authorCleanId) || { name: 'Anonymous', avatar: 'AN' };
  const featuredDate = new Date(featured.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const latest = state.posts
    .filter(b => b._id !== featured._id)
    .slice(0, 3);

  const trending = sorted.slice(1, 5);

  const slidesHTML = leadersSlides.map((slide, idx) => `
    <div class="slider-slide ${idx === 0 ? 'active' : ''}" style="background: var(--bg-gradient-${idx + 1});">
      <div class="slider-slide-inner">
        <div class="slider-slide-left">
          <span class="slide-tag">Featured Leader</span>
          <h2>${slide.name}</h2>
          <p class="slide-role">${slide.role}</p>
          <p class="slide-desc">${slide.desc}</p>
          <button class="btn btn-primary" onclick="navigate('about')">Read Biography <i class="ti ti-arrow-right"></i></button>
        </div>
        <div class="slider-slide-right">
          <div class="leader-avatar-card">
            <div class="leader-avatar-circle" style="background: ${slide.avatarGradient}">
              <span>${slide.initials}</span>
            </div>
            <div class="leader-avatar-shine"></div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  const dotsHTML = leadersSlides.map((_, idx) => `
    <div class="slider-dot ${idx === 0 ? 'active' : ''}" onclick="selectSlide(${idx})"></div>
  `).join('');

  const testimonialsHTML = testimonialsData.map(t => `
    <div class="testimonial-slide" style="width:100%;">
      <div class="testimonial-card glass-card" style="text-align:center; padding:2rem;">
        <div class="testimonial-stars" style="color:var(--color-warning); font-size:16px; margin-bottom:10px;">
          <i class="ti ti-star-filled"></i>
          <i class="ti ti-star-filled"></i>
          <i class="ti ti-star-filled"></i>
          <i class="ti ti-star-filled"></i>
          <i class="ti ti-star-filled"></i>
        </div>
        <p style="font-style:italic; font-size:15px; color:var(--text-main); margin-bottom:1.5rem;">"${t.text}"</p>
        <h4 style="font-size:14.5px; font-weight:700;">${t.name}</h4>
        <p style="font-size:11px; color:var(--text-muted); text-transform:uppercase; margin-top:2px;">${t.company}</p>
      </div>
    </div>
  `).join('');

  const testimonialDotsHTML = testimonialsData.map((_, idx) => `
    <div class="slider-dot testimonial-dot ${idx === 0 ? 'active' : ''}" onclick="selectTestimonial(${idx})"></div>
  `).join('');

  return `
    <div class="slider-wrapper">
      <div class="slider-container">
        ${slidesHTML}
      </div>
      <button class="slider-arrow prev" onclick="prevSlide()"><i class="ti ti-chevron-left"></i></button>
      <button class="slider-arrow next" onclick="nextSlide()"><i class="ti ti-chevron-right"></i></button>
      <div class="slider-dots">
        ${dotsHTML}
      </div>
    </div>

    <div class="hero-banner" onclick="navigate('read', '${featured._id}')">
      <div class="hero-content">
        <div class="hero-meta">
          <span class="hero-category">${featured.category}</span>
          <span>• ${featured.readTime} Read</span>
        </div>
        <h2>${escH(featured.title)}</h2>
        <p class="hero-desc">${escH(featured.body.slice(0, 180))}...</p>
        <div class="hero-author-row">
          <div class="avatar">${featuredAuthor.avatar}</div>
          <div class="hero-author-info">
            <h4>${featuredAuthor.name}</h4>
            <p>${featuredDate}</p>
          </div>
        </div>
      </div>
      <div class="hero-image-wrap">
        <div class="hero-image-placeholder">
          <i class="ti ti-notes-active"></i>
          <span>Featured Publication</span>
        </div>
      </div>
    </div>

    <div class="home-layout">
      <div>
        <h3 class="home-section-title"><i class="ti ti-news"></i> Latest Articles</h3>
        <div class="blogs-grid" style="grid-template-columns: 1fr; gap: 1.5rem;">
          ${latest.map(b => blogListItemHTML(b)).join('')}
        </div>
        <div style="text-align:center; margin-top: 2rem;">
          <button class="btn btn-primary" onclick="navigate('blogs')">View All Articles</button>
        </div>

        <h3 class="home-section-title" style="margin-top: 4rem;"><i class="ti ti-category"></i> Trending Categories</h3>
        <div class="category-card-show">
          ${[...new Set(state.posts.map(p => p.category))].map(c => `
            <div class="category-card-item" onclick="navigate('categories'); filterCategory('${c}')">
              <i class="ti ti-notes"></i>
              <span>${c}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="home-sidebar">
        <div class="sidebar-widget">
          <h3>Trending Stories</h3>
          ${trending.map((b, idx) => {
            const authClean = b.authorId.replace('a_', '');
            return `
              <div class="sidebar-post-item" onclick="navigate('read', '${b._id}')">
                <div style="font-size:11px; color:var(--text-muted); font-weight:700">0${idx+1}</div>
                <h4>${escH(b.title)}</h4>
                <span>${authorsData.find(a => a.id.replace('a_', '') === authClean)?.name || 'Anonymous'}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div class="sidebar-widget">
          <h3>Popular Authors</h3>
          ${authorsData.slice(0, 4).map(a => `
            <div class="author-spotlight-item" onclick="navigate('blogs'); filterAuthor('${a.id}')">
              <div class="avatar" style="width:36px; height:36px; font-size:12px">${a.avatar}</div>
              <div class="author-spotlight-info">
                <h4>${a.name}</h4>
                <p>${a.bio}</p>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="sidebar-widget" style="padding:1.5rem 1rem;">
          <h3>Testimonials</h3>
          <div style="position:relative; overflow:hidden; width:100%; height:230px;">
            <div id="testimonial-track" style="display:flex; transition:transform 0.5s ease; width:100%; height:100%;">
              ${testimonialsHTML}
            </div>
          </div>
          <div class="slider-dots" style="position:relative; bottom:0; margin-top:12px; justify-content:center">
            ${testimonialDotsHTML}
          </div>
        </div>

        <div class="sidebar-widget newsletter-card">
          <h3>Newsletter</h3>
          <p>Get professional articles on coding, startups, and career growth weekly.</p>
          <form class="newsletter-form" onsubmit="handleNewsletter(event)">
            <input type="email" id="home-nl-email" placeholder="enter email..." required>
            <button type="submit" class="btn btn-primary">Subscribe</button>
          </form>
          <div id="home-nl-status" style="font-size:11px; margin-top:8px;"></div>
        </div>
      </div>
    </div>
  `;
}

function blogListItemHTML(b) {
  const authorClean = b.authorId.replace('a_', '');
  const author = authorsData.find(a => a.id.replace('a_', '') === authorClean) || { name: 'Anonymous', avatar: 'AN' };
  const dateStr = new Date(b.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const isLiked = state.currentUser && (b.likes || []).includes(state.currentUser.username);

  return `
    <div class="blog-card" style="flex-direction:row; height: 180px; overflow:hidden;" onclick="navigate('read', '${b._id}')">
      <div class="blog-card-image" style="width: 220px; height: 100%; flex-shrink:0;">
        <i class="ti ti-article"></i>
      </div>
      <div class="blog-card-content" style="padding: 1.25rem 1.5rem; justify-content: space-between;">
        <div>
          <div class="blog-card-meta">
            <span class="blog-card-category">${b.category}</span>
            <span>${b.readTime} Read</span>
          </div>
          <h3 style="font-size: 18px; margin-bottom: 6px;">${escH(b.title)}</h3>
          <p style="margin-bottom:0; font-size: 13px; line-height: 1.45;">${escH(b.body.slice(0, 120))}...</p>
        </div>
        <div class="blog-card-footer" style="border-top: none; padding-top:0;">
          <div class="blog-card-author">
            <div class="avatar" style="width:24px; height:24px; font-size:10px">${author.avatar}</div>
            <span>${author.name}</span>
          </div>
          <div class="blog-card-stats">
            <span><i class="ti ti-calendar"></i> ${dateStr}</span>
            <span onclick="toggleLike('${b._id}', event)" style="cursor:pointer">
              <i class="${isLiked ? 'ti ti-heart-filled' : 'ti ti-heart'}" style="${isLiked ? 'color:var(--color-accent)' : ''}"></i> 
              <span id="card-like-count-${b._id}">${(b.likes || []).length}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- HERO SLIDER ACTIONS ---
function updateHeroSliderUI() {
  const slides = document.querySelectorAll('.slider-slide');
  const dots = document.querySelectorAll('.slider-dot:not(.testimonial-dot)');
  if (!slides.length) return;

  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === state.activeHeroSlide);
  });

  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === state.activeHeroSlide);
  });
}

function nextSlide() {
  state.activeHeroSlide = (state.activeHeroSlide + 1) % leadersSlides.length;
  updateHeroSliderUI();
  startAutoSliders();
}

function prevSlide() {
  state.activeHeroSlide = (state.activeHeroSlide - 1 + leadersSlides.length) % leadersSlides.length;
  updateHeroSliderUI();
  startAutoSliders();
}

function selectSlide(idx) {
  state.activeHeroSlide = idx;
  updateHeroSliderUI();
  startAutoSliders();
}

function updateTestimonialSliderUI() {
  const track = document.getElementById('testimonial-track');
  const dots = document.querySelectorAll('.testimonial-dot');
  if (!track) return;

  track.style.transform = `translateX(-${state.activeTestimonialSlide * 100}%)`;
  
  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === state.activeTestimonialSlide);
  });
}

function selectTestimonial(idx) {
  state.activeTestimonialSlide = idx;
  updateTestimonialSliderUI();
  startAutoSliders();
}

// Helper: Get CSS class for category pill based on its name
function getCategoryClass(catName) {
  if (catName === 'All') return 'cat-all';
  return 'cat-' + catName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

// Helper: Get Tabler Icon class for category
function getCategoryIcon(catName) {
  const icons = {
    'All': 'ti-grid-dots',
    'Artificial Intelligence': 'ti-cpu-2',
    'Web Development': 'ti-code',
    'Career Growth': 'ti-trending-up',
    'Digital Marketing': 'ti-speakerphone',
    'Startup Success Stories': 'ti-rocket',
    'Women Empowerment': 'ti-gender-female',
    'Technology Trends': 'ti-device-laptop',
    'Cloud Computing': 'ti-cloud',
    'Cyber Security': 'ti-shield-lock',
    'Future of Education': 'ti-school'
  };
  return icons[catName] || 'ti-hash';
}

// Helper: Generate category filter buttons HTML
function categoryFilterHTML() {
  const defaultCats = [
    'All',
    'Artificial Intelligence',
    'Web Development',
    'Career Growth',
    'Digital Marketing',
    'Startup Success Stories',
    'Women Empowerment',
    'Technology Trends',
    'Cloud Computing',
    'Cyber Security',
    'Future of Education'
  ];
  
  const postCats = [...new Set(state.posts.map(p => p.category))];
  const cats = [...defaultCats];
  postCats.forEach(c => {
    if (!cats.includes(c)) cats.push(c);
  });
  
  return `
    <div class="blog-categories" style="display:flex; justify-content:center; flex-wrap:wrap; gap:12px; margin-bottom:3rem; padding: 0 1rem;">
      ${cats.map(c => {
        const cls = getCategoryClass(c);
        const ico = getCategoryIcon(c);
        const label = c === 'All' ? 'All Topics' : c;
        return `
          <button class="category-pill ${cls} ${c === state.selectedCategory ? 'active' : ''}" onclick="filterCategory('${c}')">
            <i class="ti ${ico}"></i> ${label}
          </button>
        `;
      }).join('')}
    </div>
  `;
}

// --- BLOGS LIST VIEW ---
function blogsHTML() {
  return `
    <div class="section-header">
      <span class="section-subtitle">Articles</span>
      <h2 class="section-title">Knowledge Feed</h2>
    </div>
    
    <div class="blog-search-bar" style="max-width: 600px; margin: 0 auto 2.5rem auto; display:flex; gap:12px; padding: 0 1rem;">
      <div class="blog-search-input-wrap" style="position:relative; flex-grow:1;">
        <i class="ti ti-search" style="position:absolute; left:14px; top:50%; transform:translateY(-50%); color:var(--text-muted)"></i>
        <input type="text" id="blog-search-input" placeholder="Search title or tags..." oninput="searchPosts()" style="width:100%; padding:10px 14px 10px 38px; border-radius:var(--border-radius-sm); border:1px solid var(--border-color); background-color:var(--card-bg-solid); color:var(--text-main); outline:none;">
      </div>
      <button class="btn btn-primary" onclick="searchPosts()">Search</button>
    </div>

    ${categoryFilterHTML()}

    <div class="blogs-grid" id="blogs-list-container">
      <!-- Loaded dynamically -->
    </div>
  `;
}

// --- CATEGORIES LIST VIEW ---
function categoriesHTML() {
  return `
    <div class="section-header">
      <span class="section-subtitle">Categories</span>
      <h2 class="section-title">Filter by Topic</h2>
    </div>
    
    ${categoryFilterHTML()}

    <div class="blogs-grid" id="blogs-list-container">
      <!-- Loaded dynamically -->
    </div>
  `;
}

function renderBlogsList() {
  const container = document.getElementById('blogs-list-container');
  if (!container) return;

  let filtered = [...state.posts];
  if (state.selectedCategory !== 'All') {
    filtered = filtered.filter(p => p.category === state.selectedCategory);
  }
  if (state.selectedAuthor !== 'All') {
    const authorClean = state.selectedAuthor.replace('a_', '');
    filtered = filtered.filter(p => p.authorId.replace('a_', '') === authorClean);
  }
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q) || (p.tags || []).some(t => t.toLowerCase().includes(q)));
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding: 4rem 1rem; color:var(--text-muted);">
        <i class="ti ti-book-off" style="font-size: 48px;"></i>
        <p style="margin-top: 10px;">No publications match your filter criteria.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(b => {
    const authorClean = b.authorId.replace('a_', '');
    const author = authorsData.find(a => a.id.replace('a_', '') === authorClean) || { name: 'Anonymous', avatar: 'AN' };
    const dateStr = new Date(b.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const isLiked = state.currentUser && (b.likes || []).includes(state.currentUser.username);

    return `
      <div class="blog-card" onclick="navigate('read', '${b._id}')">
        <div class="blog-card-image">
          <i class="ti ti-article"></i>
        </div>
        <div class="blog-card-content">
          <div class="blog-card-meta">
            <span class="blog-card-category">${b.category}</span>
            <span>${b.readTime} Read</span>
          </div>
          <h3>${escH(b.title)}</h3>
          <p>${escH(b.body.slice(0, 140))}...</p>
          <div class="blog-card-footer">
            <div class="blog-card-author">
              <div class="avatar" style="width:26px; height:26px; font-size:10px">${author.avatar}</div>
              <span>${author.name}</span>
            </div>
            <div class="blog-card-stats">
              <span><i class="ti ti-calendar"></i> ${dateStr}</span>
              <span onclick="toggleLike('${b._id}', event)" style="cursor:pointer">
                <i class="${isLiked ? 'ti ti-heart-filled' : 'ti ti-heart'}" style="${isLiked ? 'color:var(--color-accent)' : ''}"></i> 
                <span id="card-like-count-${b._id}">${(b.likes || []).length}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// --- SERVICES VIEW ---
function servicesHTML() {
  return `
    <div class="section-header">
      <span class="section-subtitle">Services</span>
      <h2 class="section-title">Professional Writing & Coding</h2>
      <p class="section-desc">Acquire high-quality copywriting, SEO search optimization, and web development services handled by our writers.</p>
    </div>

    <div class="services-layout-grid">
      ${servicesData.map((s, idx) => `
        <div class="service-premium-card glass-card ${idx === 2 ? 'recommended' : ''}">
          ${idx === 2 ? '<div class="rec-badge">Popular</div>' : ''}
          <div class="service-premium-icon"><i class="ti ${s.icon}"></i></div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <div class="service-price">${s.price} <span>/ ${s.period}</span></div>
          <button class="btn btn-primary w100" style="width:100%; justify-content:center;" onclick="requestServiceQuote('${s.title}')">Get Started</button>
        </div>
      `).join('')}
    </div>

    <div class="glass-card" style="padding:3rem; text-align:center; max-width:800px; margin:0 auto;">
      <h3 style="font-family:var(--font-serif); font-size:26px; margin-bottom:10px;">Need a Customized Package?</h3>
      <p style="font-size:14.5px; color:var(--text-sub); margin-bottom:20px;">If your business requires high-volume copywriting or bespoke layout designs, contact our managers directly.</p>
      <button class="btn btn-accent" onclick="navigate('contact')">Request Custom Strategy</button>
    </div>
  `;
}

function requestServiceQuote(title) {
  alert(`Requested quote options for ${title}. Moving to Contact form.`);
  navigate('contact');
  const subj = document.getElementById('ct-subject');
  if (subj) subj.value = `Quotation request for ${title}`;
}

// --- COURSES VIEW ---
function coursesHTML() {
  return `
    <div class="section-header">
      <span class="section-subtitle">Academy</span>
      <h2 class="section-title">Blog Creation Courses</h2>
      <p class="section-desc">Learn content design, SEO clamp patterns, and serverless blog programming in our courses.</p>
    </div>

    <div class="courses-grid">
      ${coursesData.map(c => `
        <div class="course-card glass-card">
          <div class="course-duration"><i class="ti ti-clock"></i> ${c.duration} Course</div>
          <h3>${c.title}</h3>
          
          <ul class="course-curriculum">
            <li style="font-weight:700; color:var(--text-main); margin-bottom:8px;">Curriculum Outline:</li>
            ${c.curriculum.map(itm => `<li><i class="ti ti-circle-check"></i> ${itm}</li>`).join('')}
          </ul>

          <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:1.5rem;">
            <b>Benefits:</b> ${c.benefits.join(', ')}
          </div>

          <div class="service-price" style="margin-top:auto; margin-bottom:1.25rem;">${c.price} <span>total</span></div>
          <button class="btn btn-primary w100" style="width:100%; justify-content:center;" onclick="openEnrollModal('${c.id}', '${c.title}')">Enroll Now</button>
        </div>
      `).join('')}
    </div>

    <div class="certificate-preview-section">
      <div>
        <span class="slide-tag" style="background-color:rgba(93,63,211,0.06); color:var(--color-primary)">Credentials</span>
        <h3>Get Certified</h3>
        <p>Upon successfully completing any curriculum, you will receive a verified PDF certification credential suitable for framing or listing on Linkedin.</p>
        <ul style="list-style:none; font-size:13.5px; color:var(--text-sub); display:flex; flex-direction:column; gap:8px;">
          <li><i class="ti ti-circle-check" style="color:var(--color-success)"></i> Unique verification keys</li>
          <li><i class="ti ti-circle-check" style="color:var(--color-success)"></i> Access to Alumni Slack channel</li>
          <li><i class="ti ti-circle-check" style="color:var(--color-success)"></i> Profile featured in Spotlight</li>
        </ul>
      </div>

      <div class="certificate-mockup">
        <div class="cert-title">Certificate of Achievement</div>
        <p style="font-size:11px; text-transform:uppercase; letter-spacing:1px; color:#6e6b77; margin-top:8px;">This is proudly presented to</p>
        <div class="cert-name" id="cert-preview-name">${state.currentUser ? state.currentUser.fullName : 'Your Name'}</div>
        <p style="font-size:12px; color:#524f5a; line-height:1.4;">for successfully completing the advanced blogging curricula and verifying proficiency in writing, SEO clamp patterns, and web portal designs.</p>
        <div class="cert-seal"></div>
        <p style="font-size:10px; color:var(--text-muted); margin-top:10px;">Date: ${new Date().toLocaleDateString('en-US')} • ID: CERT-2026-MOCK</p>
      </div>
    </div>
  `;
}

// Course Enrollment actions
function openEnrollModal(id, title) {
  const modal = document.getElementById('modal-enroll');
  const titleEl = document.getElementById('enroll-modal-title');
  const idInput = document.getElementById('enroll-course-id');
  
  if (modal && titleEl && idInput) {
    idInput.value = id;
    titleEl.textContent = `Enroll in ${title}`;
    modal.style.display = 'flex';
    
    if (state.currentUser) {
      document.getElementById('enroll-name').value = state.currentUser.fullName || '';
      document.getElementById('enroll-email').value = state.currentUser.email || '';
      document.getElementById('enroll-phone').value = state.currentUser.mobile || '';
    }
  }
}

function closeEnrollModal() {
  const modal = document.getElementById('modal-enroll');
  if (modal) modal.style.display = 'none';
  const alertEl = document.getElementById('enroll-alert');
  if (alertEl) alertEl.style.display = 'none';
}

async function handleEnrollSubmit(event) {
  event.preventDefault();
  const id = document.getElementById('enroll-course-id').value;
  const name = document.getElementById('enroll-name').value.trim();
  const email = document.getElementById('enroll-email').value.trim();
  const phone = document.getElementById('enroll-phone').value.trim();

  const course = coursesData.find(c => c.id === id);
  if (!course) return;

  const enrollAlert = document.getElementById('enroll-alert');
  
  if (state.currentUser) {
    try {
      const res = await fetch(`/api/users/${state.currentUser.username}/enrollments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: id,
          courseTitle: course.title,
          name,
          email,
          phone
        })
      });
      if (res.ok) {
        const listRes = await fetch(`/api/users/${state.currentUser.username}/enrollments`);
        if (listRes.ok) state.enrollments = await listRes.json();
      }
    } catch (err) {
      console.error('Enrollment API error:', err);
    }
  }

  if (enrollAlert) {
    enrollAlert.style.display = 'flex';
    enrollAlert.innerHTML = `<i class="ti ti-circle-check"></i> Enrollment Successful! Check email for receipt and syllabus keys.`;
  }
  
  const certName = document.getElementById('cert-preview-name');
  if (certName) certName.textContent = name;

  setTimeout(() => {
    closeEnrollModal();
    event.target.reset();
  }, 2000);
}

// --- ABOUT US VIEW ---
function aboutHTML() {
  return `
    <div class="about-container">
      <div class="section-header" style="text-align:left;">
        <span class="section-subtitle">Our Story</span>
        <h2 class="section-title" style="font-family:var(--font-serif); font-size:38px;">About Inkwell Media</h2>
      </div>

      <div style="font-size:15.5px; color:var(--text-sub); line-height:1.7;">
        <p style="margin-bottom:1.5rem;">Inkwell is a high-fidelity publishing house and training academy. Our mission is to democratize blogging skills by offering verified courses, content services, and structured articles.</p>

        <p style="margin-bottom:1.5rem;">Founded in Pune, India, we work collaboratively with engineers, UX strategists, and analysts to build professional portfolios, and teach modern design layout clamp routines.</p>

        <div class="about-mission-box">
          <h3>Our Story</h3>
          <p>We started in 2020 as a simple team of technical writers. Over years of creating and scaling blogs, we noticed a shortage of structured mentoring programs. Today, Inkwell educates thousands of aspiring bloggers while executing content campaigns for startups globally.</p>
        </div>

        <div class="about-stats" id="about-stats-container" style="margin: 3rem 0;">
          <div class="stat-box">
            <h4 class="counter-val" data-target="3500">0</h4>
            <p>Students Trained</p>
          </div>
          <div class="stat-box">
            <h4 class="counter-val" data-target="150">0</h4>
            <p>SEO Clients</p>
          </div>
          <div class="stat-box">
            <h4 class="counter-val" data-target="12">0</h4>
            <p>Expert Authors</p>
          </div>
          <div class="stat-box">
            <h4 class="counter-val" data-target="6">0</h4>
            <p>Years in Service</p>
          </div>
        </div>

        <h3 style="font-size:18px; font-weight:800; text-transform:uppercase; color:var(--text-main); margin-bottom:1.25rem;">Our Authors Team</h3>
        <div class="about-team-grid" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap:1.25rem;">
          ${authorsData.map(a => `
            <div class="about-team-card" style="text-align:center; background-color:var(--card-bg-solid); border:1px solid var(--border-color); border-radius:var(--border-radius-md); padding:1.5rem 1rem;">
              <div class="avatar" style="width:48px; height:48px; font-size:16px; margin: 0 auto 10px auto;">${a.avatar}</div>
              <h4 style="font-size:14px; font-weight:700;">${a.name}</h4>
              <p style="font-size:11px; color:var(--text-muted);">${a.bio.split(' ')[0]} Specialist</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// Counters animation
function animateCounters() {
  const counters = document.querySelectorAll('.counter-val');
  counters.forEach(c => {
    const target = Number(c.dataset.target);
    const speed = target / 40;
    let curr = 0;
    const t = setInterval(() => {
      curr += speed;
      if (curr >= target) {
        c.textContent = target + "+";
        clearInterval(t);
      } else {
        c.textContent = Math.floor(curr);
      }
    }, 40);
  });
}

// --- CONTACT VIEW ---
function contactHTML() {
  return `
    <div class="section-header">
      <span class="section-subtitle">Get in Touch</span>
      <h2 class="section-title">Contact Our Editorial Team</h2>
    </div>

    <div class="contact-layout">
      <div class="contact-info-block">
        <h3 style="font-family:var(--font-serif); font-size:24px; margin-bottom:12px;">Contact Information</h3>
        <p style="font-size:14px; color:var(--text-sub); margin-bottom:20px;">For course inquiries, business service proposals, or support, feel free to visit or drop a message.</p>
        
        <div class="contact-info-list" style="display:flex; flex-direction:column; gap:1.25rem; margin-bottom:1.5rem;">
          <div class="contact-item" style="display:flex; gap:12px;">
            <div class="contact-item-icon" style="width:36px; height:36px; border-radius:50%; background:rgba(93,63,211,0.08); color:var(--color-primary); display:flex; align-items:center; justify-content:center;"><i class="ti ti-map-pin"></i></div>
            <div>
              <h5 style="font-size:14px; font-weight:700;">Office Address</h5>
              <p style="font-size:13px; color:var(--text-sub)">Inkwell Campus, FC Road, Pune, MH, India</p>
            </div>
          </div>
          <div class="contact-item" style="display:flex; gap:12px;">
            <div class="contact-item-icon" style="width:36px; height:36px; border-radius:50%; background:rgba(93,63,211,0.08); color:var(--color-primary); display:flex; align-items:center; justify-content:center;"><i class="ti ti-phone"></i></div>
            <div>
              <h5 style="font-size:14px; font-weight:700;">Phone Number</h5>
              <p style="font-size:13px; color:var(--text-sub)">+91 (20) 2588-4000</p>
            </div>
          </div>
          <div class="contact-item" style="display:flex; gap:12px;">
            <div class="contact-item-icon" style="width:36px; height:36px; border-radius:50%; background:rgba(93,63,211,0.08); color:var(--color-primary); display:flex; align-items:center; justify-content:center;"><i class="ti ti-mail"></i></div>
            <div>
              <h5 style="font-size:14px; font-weight:700;">Email Address</h5>
              <p style="font-size:13px; color:var(--text-sub)">support@inkwellblog.com</p>
            </div>
          </div>
        </div>

        <a href="https://wa.me/919876543210" class="whatsapp-widget" target="_blank" style="display:inline-flex; align-items:center; gap:8px; padding:10px 18px; background:rgba(37, 211, 102, 0.1); border:1px solid rgba(37, 211, 102, 0.2); color:#25D366; border-radius:8px; text-decoration:none; font-weight:700; font-size:13px;">
          <i class="ti ti-brand-whatsapp"></i> WhatsApp Direct
        </a>

        <div class="google-map-mock" style="height:200px; width:100%; border-radius:var(--border-radius-md); border:1px solid var(--border-color); background:radial-gradient(circle, #fbfaf8 0%, #ebe7de 100%); margin-top:20px; display:flex; align-items:center; justify-content:center;">
          <div class="map-radar" style="width:80px; height:80px; border-radius:50%; border:1px solid var(--color-primary); position:absolute; animation: radarPulse 2s infinite linear;"></div>
          <div style="text-align:center; z-index:2">
            <i class="ti ti-map-pin" style="font-size:28px; color:var(--color-primary);"></i>
            <p style="font-size:12px; font-weight:700; margin-top:4px;">FC Road GPS Node</p>
          </div>
        </div>
      </div>

      <form class="sidebar-widget" onsubmit="handleContactSubmit(event)" style="padding:2.25rem;">
        <div id="ct-success-alert" class="feedback-success-alert" style="display:none"></div>
        <div id="ct-error-msg"></div>

        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="ct-name" placeholder="Full Name" required>
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="ct-email" placeholder="you@domain.com" required>
        </div>
        <div class="form-group">
          <label>Phone Number</label>
          <input type="text" id="ct-phone" placeholder="+91 98765 43210" required>
        </div>
        <div class="form-group">
          <label>Subject</label>
          <input type="text" id="ct-subject" placeholder="Query Subject" required>
        </div>
        <div class="form-group">
          <label>Message</label>
          <textarea id="ct-message" rows="4" placeholder="Detail your query..." required></textarea>
        </div>
        <button type="submit" class="btn btn-primary w100" style="justify-content:center; width:100%">Send Query</button>
      </form>
    </div>
  `;
}

async function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('ct-name').value.trim();
  const email = document.getElementById('ct-email').value.trim();
  const phone = document.getElementById('ct-phone').value.trim();
  const subject = document.getElementById('ct-subject').value.trim();
  const message = document.getElementById('ct-message').value.trim();

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, subject, message })
    });
    if (res.ok) {
      const alertEl = document.getElementById('ct-success-alert');
      if (alertEl) {
        alertEl.style.display = 'flex';
        alertEl.innerHTML = `<i class="ti ti-circle-check"></i> Thank you! Message sent. Our support staff will email back within 24 hours.`;
      }
      event.target.reset();
    }
  } catch (err) {
    console.error('Contact API submit error:', err);
  }
}

// --- FEEDBACK VIEW ---
function feedbackHTML() {
  return `
    <div class="section-header">
      <span class="section-subtitle">Feedback</span>
      <h2 class="section-title">Rate Inkwell Platform</h2>
    </div>

    <div class="contact-layout" style="max-width:800px;">
      <div style="display:flex; flex-direction:column; justify-content:center;">
        <h3 style="font-family:var(--font-serif); font-size:24px; margin-bottom:12px;">Share Your Review</h3>
        <p style="font-size:14.5px; color:var(--text-sub); line-height:1.6; margin-bottom:20px;">We value suggestions from our reader community. Rate your overall platform experience and share recommendations.</p>
        <div class="rating-stars" style="font-size:28px;">
          <i class="ti ti-star-filled" style="color:var(--color-warning)"></i>
          <i class="ti ti-star-filled" style="color:var(--color-warning)"></i>
          <i class="ti ti-star-filled" style="color:var(--color-warning)"></i>
          <i class="ti ti-star-filled" style="color:var(--color-warning)"></i>
          <i class="ti ti-star-filled" style="color:var(--color-warning)"></i>
        </div>
      </div>

      <form class="sidebar-widget" onsubmit="handleFeedbackSubmit(event)" style="padding:2.25rem;">
        <div class="form-group">
          <label>Name</label>
          <input type="text" id="fb-name" placeholder="Your Name" required>
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="fb-email" placeholder="you@domain.com" required>
        </div>
        <div class="form-group">
          <label>Rating Index</label>
          <div class="rating-stars">
            ${[1, 2, 3, 4, 5].map(v => `
              <button type="button" class="rate-star-btn ${v <= state.selectedRating ? 'active' : ''}" data-star="${v}" onclick="setRating(${v})">
                <i class="ti ti-star-filled"></i>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="form-group">
          <label>Experience details</label>
          <input type="text" id="fb-experience" placeholder="E.g. Great layouts, clean typography" required>
        </div>
        <div class="form-group">
          <label>Suggestions</label>
          <textarea id="fb-suggestions" rows="3" placeholder="How can we improve courses or services?" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary w100" style="justify-content:center; width:100%">Submit Review</button>
      </form>
    </div>
  `;
}

function setRating(v) {
  state.selectedRating = v;
  updateStarRatingUI();
}

function updateStarRatingUI() {
  const stars = document.querySelectorAll('.rate-star-btn');
  stars.forEach(s => {
    const starVal = Number(s.dataset.star);
    s.classList.toggle('active', starVal <= state.selectedRating);
  });
}

async function handleFeedbackSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('fb-name').value.trim();
  const email = document.getElementById('fb-email').value.trim();
  const experience = document.getElementById('fb-experience').value.trim();
  const suggestions = document.getElementById('fb-suggestions').value.trim();

  try {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, rating: state.selectedRating, experience, suggestions })
    });
    if (res.ok) {
      event.target.reset();
      state.selectedRating = 5;
      updateStarRatingUI();
      const modal = document.getElementById('modal-thankyou');
      if (modal) modal.style.display = 'flex';
    }
  } catch (err) {
    console.error('Feedback submit API error:', err);
  }
}

function closeThankYouModal() {
  const modal = document.getElementById('modal-thankyou');
  if (modal) modal.style.display = 'none';
}

// --- SECURE LOGIN / REGISTER FORMS ---
function loginHTML() {
  return `
    <div class="auth-wrap">
      <div class="auth-card">
        <div class="auth-logo">
          <i class="ti ti-lock-square"></i>
          <h2>Portal Login</h2>
          <p>Access your dashboard and bookmarks</p>
        </div>
        
        <div id="auth-error"></div>

        <div class="form-group">
          <label>Email Address / Username</label>
          <input type="text" id="l-email" placeholder="you@domain.com or puja" required>
        </div>
        <div class="form-group" style="position:relative;">
          <label>Password</label>
          <input type="password" id="l-password" placeholder="••••••••" required>
          <button class="pass-toggle" type="button" onclick="togglePassVisibility('l-password')"><i class="ti ti-eye"></i></button>
        </div>

        <div class="auth-check-row">
          <label><input type="checkbox" id="remember-me"> Remember Me</label>
          <button type="button" onclick="openForgotModal()">Forgot Password?</button>
        </div>

        <button class="btn btn-primary w100" style="justify-content:center; width:100%; padding:11px;" onclick="handleLogin()">Sign In</button>

        <div class="auth-switch">
          New to Inkwell? <button onclick="navigate('register')">Register Now</button>
        </div>
      </div>
    </div>
  `;
}

function registerHTML() {
  return `
    <div class="auth-wrap">
      <div class="auth-card" style="max-width:460px;">
        <div class="auth-logo">
          <i class="ti ti-user-plus"></i>
          <h2>Create Account</h2>
          <p>Join the professional blogging community</p>
        </div>
        
        <div id="auth-error"></div>

        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="r-fullname" placeholder="Puja Davghat" required>
        </div>
        <div class="form-group">
          <label>Username</label>
          <input type="text" id="r-username" placeholder="puja12" required>
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="r-email" placeholder="you@domain.com" required>
        </div>
        <div class="form-group">
          <label>Mobile Number</label>
          <input type="text" id="r-mobile" placeholder="+91 98765 43210" required>
        </div>
        <div class="form-group" style="position:relative; margin-bottom: 6px;">
          <label>Password</label>
          <input type="password" id="r-password" placeholder="••••••••" required>
          <button class="pass-toggle" type="button" onclick="togglePassVisibility('r-password')"><i class="ti ti-eye"></i></button>
        </div>
        <div class="pass-strength-bar"><div class="pass-strength-fill" id="strength-bar-fill"></div></div>
        
        <div class="form-group" style="position:relative; margin-top: 15px;">
          <label>Confirm Password</label>
          <input type="password" id="r-confirm" placeholder="••••••••" required>
        </div>

        <button class="btn btn-primary w100" style="justify-content:center; width:100%; padding:11px; margin-top:10px;" onclick="handleRegister()">Create Account</button>

        <div class="auth-switch">
          Have an account? <button onclick="navigate('login')">Sign In</button>
        </div>
      </div>
    </div>
  `;
}

function togglePassVisibility(id) {
  const el = document.getElementById(id);
  if (el) {
    el.type = el.type === 'password' ? 'text' : 'password';
  }
}

function bindPasswordStrengthValidator() {
  const input = document.getElementById('r-password');
  const bar = document.getElementById('strength-bar-fill');
  if (!input || !bar) return;

  input.addEventListener('input', () => {
    const val = input.value;
    let score = 0;
    if (val.length >= 6) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    bar.style.width = `${score * 25}%`;
    if (score <= 1) {
      bar.style.backgroundColor = 'var(--color-danger)';
    } else if (score <= 3) {
      bar.style.backgroundColor = 'var(--color-warning)';
    } else {
      bar.style.backgroundColor = 'var(--color-success)';
    }
  });
}

// Authentication Actions
async function handleLogin() {
  const email = document.getElementById('l-email').value.trim();
  const password = document.getElementById('l-password').value;
  const remember = document.getElementById('remember-me').checked;

  if (!email || !password) {
    showAuthError('Please fill out all fields.');
    return;
  }

  try {
    const res = await fetch('/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      showAuthError(data.error || 'Login failed.');
      return;
    }

    localStorage.setItem('inkwell_session', JSON.stringify(data));
    state.currentUser = data;
    
    if (remember) {
      localStorage.setItem('inkwell_remember', email);
    } else {
      localStorage.removeItem('inkwell_remember');
    }

    // Load user bookmarks & enrollments from API
    const bRes = await fetch(`/api/users/${data.username}/bookmarks`);
    if (bRes.ok) state.bookmarks = await bRes.json();
    
    const eRes = await fetch(`/api/users/${data.username}/enrollments`);
    if (eRes.ok) state.enrollments = await eRes.json();

    navigate('dashboard');
  } catch (err) {
    console.error('Login error:', err);
    showAuthError('Connection error connecting to backend.');
  }
}

async function handleRegister() {
  const fullName = document.getElementById('r-fullname').value.trim();
  const username = document.getElementById('r-username').value.trim();
  const email = document.getElementById('r-email').value.trim();
  const mobile = document.getElementById('r-mobile').value.trim();
  const password = document.getElementById('r-password').value;
  const confirm = document.getElementById('r-confirm').value;

  if (!fullName || !username || !email || !mobile || !password) {
    showAuthError('All fields are required.');
    return;
  }

  if (password !== confirm) {
    showAuthError('Confirm password does not match.');
    return;
  }

  try {
    const res = await fetch('/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, username, email, mobile, password })
    });
    const data = await res.json();
    if (!res.ok) {
      showAuthError(data.error || 'Registration failed.');
      return;
    }

    localStorage.setItem('inkwell_session', JSON.stringify(data));
    state.currentUser = data;
    state.bookmarks = [];
    state.enrollments = [];

    navigate('dashboard');
  } catch (err) {
    console.error('Registration error:', err);
    showAuthError('Connection error connecting to backend.');
  }
}

function logout() {
  localStorage.removeItem('inkwell_session');
  state.currentUser = null;
  state.bookmarks = [];
  state.enrollments = [];
  navigate('home');
}

function showAuthError(msg) {
  const el = document.getElementById('auth-error');
  if (el) el.innerHTML = `<div class="error-msg"><i class="ti ti-alert-triangle"></i> ${msg}</div>`;
}

// Forgot Password modals actions
function openForgotModal() {
  const modal = document.getElementById('modal-forgot');
  if (modal) modal.style.display = 'flex';
}

function closeForgotModal() {
  const modal = document.getElementById('modal-forgot');
  if (modal) modal.style.display = 'none';
  const alertEl = document.getElementById('forgot-alert');
  if (alertEl) alertEl.style.display = 'none';
}

function handleForgotSubmit(event) {
  event.preventDefault();
  const alertEl = document.getElementById('forgot-alert');
  if (alertEl) {
    alertEl.style.display = 'flex';
    alertEl.innerHTML = `<i class="ti ti-circle-check"></i> Password reset link sent to email address.`;
  }
  setTimeout(() => {
    closeForgotModal();
    event.target.reset();
  }, 2000);
}

// --- USER DASHBOARD ---
function dashboardHTML() {
  return `
    <div class="page" style="max-width: 1100px; padding: 3rem 1.5rem">
      <div class="section-header" style="text-align:left; margin-bottom: 2.5rem">
        <span class="section-subtitle">User Area</span>
        <h2 class="section-title">Welcome back, ${state.currentUser.fullName || state.currentUser.username}!</h2>
      </div>

      <div class="dashboard-grid">
        <div class="dashboard-sidebar-menu">
          <div class="dash-menu-item ${state.dashTab === 'profile' ? 'active' : ''}" onclick="selectDashboardTab('profile')">
            <i class="ti ti-user-circle"></i> Profile Details
          </div>
          <div class="dash-menu-item ${state.dashTab === 'bookmarks' ? 'active' : ''}" onclick="selectDashboardTab('bookmarks')">
            <i class="ti ti-bookmark"></i> Bookmarked Articles
          </div>
          <div class="dash-menu-item ${state.dashTab === 'enrollments' ? 'active' : ''}" onclick="selectDashboardTab('enrollments')">
            <i class="ti ti-certificate"></i> Enrolled Courses
          </div>
          <div class="dash-menu-item ${state.dashTab === 'posts' ? 'active' : ''}" onclick="selectDashboardTab('posts')">
            <i class="ti ti-notes-active"></i> Create & Manage Posts
          </div>
        </div>

        <div class="glass-card" id="dashboard-tab-panel" style="padding: 2.5rem;">
          <!-- Loaded dynamically -->
        </div>
      </div>
    </div>
  `;
}

function selectDashboardTab(tabName) {
  state.dashTab = tabName;
  const items = document.querySelectorAll('.dash-menu-item');
  items.forEach(itm => {
    itm.classList.toggle('active', itm.textContent.toLowerCase().includes(tabName));
  });

  renderDashboardTab();
}

function renderDashboardTab() {
  const panel = document.getElementById('dashboard-tab-panel');
  if (!panel) return;

  if (state.dashTab === 'bookmarks') {
    const list = state.posts.filter(p => state.bookmarks.includes(p._id));
    if (!list.length) {
      panel.innerHTML = `<h3 style="font-size:18px;margin-bottom:12px;">Bookmarks</h3><p style="color:var(--text-muted);font-size:13.5px;">No bookmarked articles yet. Search blogs to add some!</p>`;
      return;
    }
    panel.innerHTML = `
      <h3 style="font-size:18px;margin-bottom:1.5rem;">Bookmarked Articles</h3>
      <div class="blogs-grid" style="grid-template-columns: 1fr; gap:12px;">
        ${list.map(b => `
          <div class="blog-card" style="flex-direction:row; height:100px; padding:10px 16px; align-items:center;" onclick="navigate('read', '${b._id}')">
            <h4 style="font-family:var(--font-serif); font-size:15px; flex-grow:1;">${escH(b.title)}</h4>
            <span style="font-size:12px; color:var(--text-muted);">${b.category}</span>
          </div>
        `).join('')}
      </div>
    `;
  } else if (state.dashTab === 'enrollments') {
    if (!state.enrollments.length) {
      panel.innerHTML = `<h3 style="font-size:18px;margin-bottom:12px;">Enrolled Courses</h3><p style="color:var(--text-muted);font-size:13.5px;">You have not enrolled in any blogging creation courses yet. Check Courses in the navbar!</p>`;
      return;
    }
    panel.innerHTML = `
      <h3 style="font-size:18px;margin-bottom:1.5rem;">Enrolled Courses</h3>
      <div style="display:flex; flex-direction:column; gap:14px;">
        ${state.enrollments.map(e => `
          <div style="padding:15px 20px; background:rgba(255,255,255,0.02); border:1px solid var(--border-color); border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
            <div>
              <h4 style="font-size:15px; font-weight:700;">${e.courseTitle}</h4>
              <p style="font-size:11px; color:var(--text-muted); margin-top:2px;">Enrolled on ${new Date(e.date).toLocaleDateString()}</p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="alert('Launching course compiler modules...')">Resume Course</button>
          </div>
        `).join('')}
      </div>
    `;
  } else if (state.dashTab === 'posts') {
    const cleanUsername = state.currentUser.username.toLowerCase();
    const my = state.posts.filter(p => p.authorId === `a_${cleanUsername}` || p.authorId === cleanUsername);
    
    panel.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
        <h3 style="font-size:18px;">Create & Manage Publications</h3>
        <button class="btn btn-primary btn-sm" onclick="navigate('write')"><i class="ti ti-plus"></i> Write Article</button>
      </div>

      <div class="blogs-grid" style="grid-template-columns:1fr; gap:12px;">
        ${my.map(p => `
          <div style="padding:15px 20px; background:rgba(255,255,255,0.02); border:1px solid var(--border-color); border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
            <h4 style="font-family:var(--font-serif); font-size:15px; cursor:pointer;" onclick="navigate('read', '${p._id}')">${escH(p.title)}</h4>
            <div style="display:flex; gap:10px;">
              <button class="btn btn-sm" onclick="state.editPostId='${p._id}'; navigate('edit')"><i class="ti ti-pencil"></i></button>
              <button class="btn btn-sm btn-danger" onclick="deletePost('${p._id}', event)"><i class="ti ti-trash"></i></button>
            </div>
          </div>
        `).join('')}
        ${!my.length ? `<p style="color:var(--text-muted); font-size:13px; text-align:center;">You haven't written any publications yet.</p>` : ''}
      </div>
    `;
  } else {
    panel.innerHTML = `
      <h3 style="font-size:18px;margin-bottom:1.5rem;">Profile Details</h3>
      <div style="display:flex; flex-direction:column; gap:14px; max-width:440px;">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="prof-fullname" value="${state.currentUser.fullName || ''}">
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="prof-email" value="${state.currentUser.email || ''}" disabled>
        </div>
        <div class="form-group">
          <label>Mobile Phone</label>
          <input type="text" id="prof-mobile" value="${state.currentUser.mobile || ''}">
        </div>
        <div class="form-group">
          <label>Profile Biography</label>
          <textarea id="prof-bio" rows="3">${state.currentUser.bio || ''}</textarea>
        </div>
        <button class="btn btn-primary" onclick="updateProfile()" style="margin-top:10px;">Save Profile Changes</button>
        <span id="prof-status" style="font-size:12px; color:var(--color-success); margin-top:8px;"></span>
      </div>
    `;
  }
}

async function updateProfile() {
  const fullname = document.getElementById('prof-fullname').value.trim();
  const mobile = document.getElementById('prof-mobile').value.trim();
  const bio = document.getElementById('prof-bio').value.trim();
  const status = document.getElementById('prof-status');

  try {
    const res = await fetch(`/api/users/${state.currentUser.username}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: fullname, mobile, bio })
    });
    if (res.ok) {
      const updatedUser = await res.json();
      // Retain password locally in session
      updatedUser.password = state.currentUser.password;
      state.currentUser = updatedUser;
      localStorage.setItem('inkwell_session', JSON.stringify(updatedUser));
      
      if (status) {
        status.innerHTML = `<i class="ti ti-circle-check"></i> Changes updated successfully!`;
        setTimeout(() => status.innerHTML = '', 2500);
      }
    }
  } catch (err) {
    console.error('Profile update error:', err);
  }
}

// --- ARTICLE DETAIL VIEW PAGE ---
function readHTML() {
  const b = state.posts.find(x => x._id === state.activeArticleId);
  if (!b) return homeHTML();

  const authorClean = b.authorId.replace('a_', '');
  const author = authorsData.find(a => a.id.replace('a_', '') === authorClean) || { name: 'Anonymous', avatar: 'AN' };
  const dateStr = new Date(b.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  
  const isLiked = state.currentUser && (b.likes || []).includes(state.currentUser.username);
  const isBookmarked = state.currentUser && state.bookmarks.includes(b._id);

  return `
    <article class="article-container">
      <div class="article-header">
        <span class="hero-category">${b.category}</span>
        <h1 style="margin-top:12px; font-family:var(--font-serif);">${escH(b.title)}</h1>
        
        <div class="article-author-row">
          <div class="avatar">${author.avatar}</div>
          <div class="article-author-meta">
            <h4>By ${author.name}</h4>
            <p>Published ${dateStr} • ${b.readTime} Read</p>
          </div>
          <div class="article-actions">
            <button class="article-action-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${b._id}', event)">
              <i class="${isLiked ? 'ti ti-heart-filled' : 'ti ti-heart'}"></i>
              <span id="read-like-count">${(b.likes || []).length}</span>
            </button>
            <button class="article-action-btn ${isBookmarked ? 'active' : ''}" onclick="toggleBookmark('${b._id}', event)" title="Bookmark Article">
              <i class="${isBookmarked ? 'ti ti-bookmark-filled' : 'ti ti-bookmark'}"></i>
            </button>
            <button class="article-action-btn" onclick="openShareModal('${b._id}')" title="Share Article">
              <i class="ti ti-share"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="article-body">
        ${escH(b.body)}
      </div>

      <div class="article-tags" style="margin-bottom:3rem">
        ${(b.tags || []).map(t => `<span class="tag">#${escH(t)}</span>`).join('')}
      </div>

      <div class="glass-card" style="display:flex; gap:1.25rem; margin-bottom:4rem; padding:2rem;">
        <div class="avatar ${author.avClass}" style="width:54px; height:54px; font-size:18px; flex-shrink:0;">${author.avatar}</div>
        <div>
          <h4 style="font-size:15px; font-weight:700;">About ${author.name}</h4>
          <p style="font-size:13.5px; color:var(--text-sub); margin-top:4px;">${author.bio}</p>
        </div>
      </div>

      <div class="comments-section">
        <h3 class="comments-title"><i class="ti ti-messages"></i> Comments (<span id="read-comment-count">${(b.comments || []).length}</span>)</h3>
        
        <div id="comments-list-container">
          <!-- Rendered dynamically -->
        </div>

        <form class="comment-form" onsubmit="handleCommentSubmit(event)">
          <div class="form-group">
            <textarea id="read-comment-input" rows="3" placeholder="Share your response..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Post Comment</button>
        </form>
      </div>
    </article>
  `;
}

function renderCommentsSection() {
  const container = document.getElementById('comments-list-container');
  if (!container) return;

  const b = state.posts.find(x => x._id === state.activeArticleId);
  if (!b || !b.comments || !b.comments.length) {
    container.innerHTML = `<div style="text-align:center; color:var(--text-muted); font-size:13.5px; padding:1.5rem 0">No comments yet. Be the first to share your thoughts!</div>`;
    return;
  }

  container.innerHTML = b.comments.map(c => `
    <div class="comment-box">
      <div class="comment-header">
        <div class="avatar" style="width:26px; height:26px; font-size:10px">${c.author[0].toUpperCase()}</div>
        <div class="comment-meta">
          <h4>${c.author}</h4>
          <p>${new Date(c.date).toLocaleDateString()}</p>
        </div>
      </div>
      <div class="comment-body">${escH(c.text)}</div>
    </div>
  `).join('');
}

async function handleCommentSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('read-comment-input');
  const text = input?.value.trim();
  if (!text) return;

  const b = state.posts.find(x => x._id === state.activeArticleId);
  if (!b) return;

  const author = state.currentUser ? state.currentUser.fullName || state.currentUser.username : 'Guest Reader';

  try {
    const res = await fetch(`/api/posts/${state.activeArticleId}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ author, text })
    });
    if (res.ok) {
      const updatedPost = await res.json();
      const idx = state.posts.findIndex(x => x._id === state.activeArticleId);
      if (idx !== -1) {
        state.posts[idx] = updatedPost;
      }
      
      input.value = '';
      renderCommentsSection();
      const countEl = document.getElementById('read-comment-count');
      if (countEl) countEl.textContent = updatedPost.comments.length;
    }
  } catch (err) {
    console.error('Comment submit error:', err);
  }
}

// --- ARTICLE ACTIONS CONTROLLERS ---

async function toggleLike(postId, event) {
  if (event) event.stopPropagation();
  
  if (!state.currentUser) {
    alert('Please login to like articles.');
    navigate('login');
    return;
  }

  try {
    const res = await fetch(`/api/posts/${postId}/like`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: state.currentUser.username })
    });
    if (res.ok) {
      const updatedPost = await res.json();
      const idx = state.posts.findIndex(x => x._id === postId);
      if (idx !== -1) {
        state.posts[idx] = updatedPost;
      }

      const cardLikesCount = document.getElementById(`card-like-count-${postId}`);
      const readLikesCount = document.getElementById('read-like-count');
      const readBtn = document.querySelector('.article-action-btn:first-child');

      if (cardLikesCount) cardLikesCount.textContent = updatedPost.likes.length;
      if (readLikesCount) readLikesCount.textContent = updatedPost.likes.length;
      if (readBtn) {
        const isLiked = updatedPost.likes.includes(state.currentUser.username);
        readBtn.classList.toggle('liked', isLiked);
        readBtn.querySelector('i').className = isLiked ? 'ti ti-heart-filled' : 'ti ti-heart';
      }

      if (state.view === 'blogs' || state.view === 'categories') {
        renderBlogsList();
      }
    }
  } catch (err) {
    console.error('Like toggle API error:', err);
  }
}

async function toggleBookmark(postId, event) {
  if (event) event.stopPropagation();

  if (!state.currentUser) {
    alert('Please login to bookmark articles.');
    navigate('login');
    return;
  }

  try {
    const res = await fetch(`/api/users/${state.currentUser.username}/bookmarks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId })
    });
    if (res.ok) {
      state.bookmarks = await res.json();
      
      const btn = document.querySelector('.article-action-btn[title="Bookmark Article"]');
      if (btn) {
        const isBookmarked = state.bookmarks.includes(postId);
        btn.classList.toggle('active', isBookmarked);
        btn.querySelector('i').className = isBookmarked ? 'ti ti-bookmark-filled' : 'ti ti-bookmark';
      }
    }
  } catch (err) {
    console.error('Bookmark toggle API error:', err);
  }
}

// Sharing Modals Actions
function openShareModal(postId) {
  const modal = document.getElementById('modal-share');
  if (modal) {
    modal.style.display = 'flex';
    modal.dataset.postId = postId;
  }
}

function closeShareModal() {
  const modal = document.getElementById('modal-share');
  if (modal) modal.style.display = 'none';
  const status = document.getElementById('copy-status-txt');
  if (status) status.textContent = '';
}

function copyShareLink() {
  const modal = document.getElementById('modal-share');
  const postId = modal?.dataset.postId;
  const status = document.getElementById('copy-status-txt');

  const shareUrl = `${window.location.origin}/read/${postId}`;
  
  navigator.clipboard.writeText(shareUrl).then(() => {
    if (status) status.textContent = 'Link copied to clipboard!';
    setTimeout(closeShareModal, 1500);
  }).catch(() => {
    if (status) status.textContent = 'Failed to copy link.';
  });
}

// --- BLOG EDIT / WRITE HTML WRITER ---
function editorHTML() {
  const isEdit = state.view === 'edit';
  const p = isEdit ? state.posts.find(x => x._id === state.editPostId) : null;
  const cats = ['Artificial Intelligence', 'Web Development', 'Career Growth', 'Digital Marketing', 'Startup Success Stories', 'Women Empowerment', 'Technology Trends', 'Cloud Computing', 'Cyber Security', 'Future of Education'];

  return `
    <div class="page" style="max-width: 760px; padding:3rem 1.5rem">
      <div class="editor-card glass-card" style="padding: 2.5rem;">
        <h2>${isEdit ? 'Edit Publication' : 'Draft New Publication'}</h2>
        
        <div class="form-group">
          <label>Title</label>
          <input id="ed-title" type="text" placeholder="Design trends of 2026..." value="${escAttr(p?.title || '')}">
        </div>

        <div class="form-group">
          <label>Category</label>
          <select id="ed-category" style="width:100%; border:1px solid var(--border-color); border-radius:var(--border-radius-sm); padding:10px; background:var(--card-bg-solid); color:var(--text-main); font-size:14px">
            ${cats.map(c => `<option value="${c}" ${(p && p.category === c) ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>

        <div class="form-group">
          <label>Content body</label>
          <textarea id="ed-body" rows="12" placeholder="Tell your story...">${escH(p?.body || '')}</textarea>
        </div>

        <div class="form-group">
          <label>Tags <span style="color:var(--text-muted);font-weight:400;text-transform:none">(comma-separated)</span></label>
          <input id="ed-tags" type="text" placeholder="Design, Tech, Development" value="${escAttr((p?.tags || []).join(', '))}">
        </div>

        <div id="ed-error"></div>

        <div class="editor-actions" style="display:flex; justify-content:flex-end; gap:10px; margin-top:1.5rem; border-top:1px solid var(--border-color); padding-top:1.5rem;">
          <button class="btn" onclick="navigate('dashboard')">Cancel</button>
          <button class="btn btn-primary" onclick="savePost('${isEdit ? state.editPostId : ''}')">
            <i class="ti ti-check" aria-hidden="true"></i> ${isEdit ? 'Save Changes' : 'Publish Article'}
          </button>
        </div>
      </div>
    </div>
  `;
}

async function savePost(editId) {
  const title = document.getElementById('ed-title')?.value.trim();
  const body = document.getElementById('ed-body')?.value.trim();
  const tagsRaw = document.getElementById('ed-tags')?.value;
  const tags = tagsRaw ? tagsRaw.split(',').map(t => t.trim()).filter(Boolean) : [];
  const category = document.getElementById('ed-category')?.value;
  const errEl = document.getElementById('ed-error');

  if (!title || !body) {
    if (errEl) errEl.innerHTML = `<div class="error-msg"><i class="ti ti-alert-triangle"></i>Title and content are required.</div>`;
    return;
  }

  const authorId = state.currentUser.username;
  
  try {
    let res;
    if (editId) {
      res = await fetch(`/api/posts/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body, category, tags })
      });
    } else {
      res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body, authorId, category, tags })
      });
    }
    
    if (res.ok) {
      // Refresh list
      const pRes = await fetch('/api/posts');
      if (pRes.ok) state.posts = await pRes.json();
      navigate('dashboard');
    } else {
      const data = await res.json();
      if (errEl) errEl.innerHTML = `<div class="error-msg"><i class="ti ti-alert-triangle"></i> ${data.error || 'Failed to save post.'}</div>`;
    }
  } catch (err) {
    console.error('Save post API error:', err);
  }
}

async function deletePost(postId, event) {
  if (event) event.stopPropagation();
  if (!confirm('Are you sure you want to delete this post?')) return;

  try {
    const res = await fetch(`/api/posts/${postId}`, { method: 'DELETE' });
    if (res.ok) {
      const pRes = await fetch('/api/posts');
      if (pRes.ok) state.posts = await pRes.json();
      
      if (state.selectedPostId === postId) {
        state.selectedPostId = null;
      }
      renderView();
    }
  } catch (err) {
    console.error('Delete post error:', err);
  }
}

// --- NEWSLETTER INTEGRATION ---
function handleNewsletter(event) {
  event.preventDefault();
  const emailInput = event.target.querySelector('input');
  const email = emailInput?.value.trim();
  const status = event.target.nextElementSibling;
  if (!email || !status) return;

  const list = JSON.parse(localStorage.getItem('inkwell_newsletters') || '[]');
  if (list.includes(email)) {
    status.style.color = 'var(--color-danger)';
    status.innerHTML = `<i class="ti ti-alert-triangle"></i> Already subscribed!`;
    return;
  }
  list.push(email);
  localStorage.setItem('inkwell_newsletters', JSON.stringify(list));

  status.style.color = 'var(--color-success)';
  status.innerHTML = `<i class="ti ti-circle-check"></i> Subscribed successfully!`;
  emailInput.value = '';
}

// --- FILTER & SEARCH CONTROLS ---
function filterCategory(catName) {
  state.selectedCategory = catName;
  state.selectedAuthor = 'All';

  // Dynamic active pill highlighting
  document.querySelectorAll('.category-pill').forEach(btn => {
    const onclickAttr = btn.getAttribute('onclick') || '';
    const isActive = onclickAttr.includes(`'${catName}'`);
    btn.classList.toggle('active', isActive);
  });

  renderBlogsList();
}

function filterAuthor(authorId) {
  state.selectedAuthor = authorId;
  state.selectedCategory = 'All';
  renderBlogsList();
}

function searchPosts() {
  const input = document.getElementById('blog-search-input');
  state.searchQuery = input ? input.value.trim() : '';
  renderBlogsList();
}

// --- FLOATING SUPPORT AI CHATBOT ---
function toggleChatbot() {
  const panel = document.getElementById('chatbot-panel');
  if (!panel) return;

  if (panel.style.display === 'flex') {
    panel.style.display = 'none';
  } else {
    panel.style.display = 'flex';
    const area = document.getElementById('chatbot-message-area');
    if (area) area.scrollTop = area.scrollHeight;
  }
}

function sendChatMsg() {
  const input = document.getElementById('chatbot-input');
  const text = input?.value.trim();
  if (!text) return;

  appendChatMsg(text, 'user');
  input.value = '';

  const area = document.getElementById('chatbot-message-area');
  area.scrollTop = area.scrollHeight;

  setTimeout(() => {
    let reply = "I'm not sure how to answer that. Ask me about our Blogging Courses, Services Pricing, or team authors!";
    const q = text.toLowerCase();

    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      reply = "Hello! I am your Inkwell assistant. How can I help you today?";
    } else if (q.includes('course') || q.includes('learn') || q.includes('price')) {
      reply = "We offer 3 blogging courses: Beginner (₹4,999), Professional (₹9,999), and Advanced (₹14,999). Click Courses in the navbar to enroll!";
    } else if (q.includes('service') || q.includes('writing') || q.includes('seo')) {
      reply = "We provide content creation, SEO optimization, and web development services. Visit our Services tab to view our pricing grid.";
    } else if (q.includes('author') || q.includes('writer') || q.includes('team')) {
      reply = "Our seed team of writers includes Puja Davghat, Kalyani Darekar, Sanskar Dumbare, Nilam Bhapkar, Shreyas Nikam, Mangesh Kanase, Omkar Deshmukh, and Janhvi Birajdar.";
    } else if (q.includes('kalam') || q.includes('tata') || q.includes('pichai') || q.includes('gopinath') || q.includes('murty')) {
      reply = "They are featured on our homepage Carousel slider. Click 'Explore' to read their biographies!";
    } else if (q.includes('contact') || q.includes('pune') || q.includes('phone')) {
      reply = "Our office is on FC Road, Pune. You can drop us a query using our Contact page form.";
    }

    appendChatMsg(reply, 'bot');
    area.scrollTop = area.scrollHeight;
  }, 700);
}

function appendChatMsg(text, sender) {
  const area = document.getElementById('chatbot-message-area');
  if (!area) return;

  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  div.textContent = text;
  area.appendChild(div);
}

// Helper: Escape HTML
function escH(s) {
  if (!s) return '';
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Helper: Escape Attribute
function escAttr(s) {
  if (!s) return '';
  return s.replace(/"/g, '&quot;');
}
