const authors = [
  { username: 'puja', fullName: 'Puja Davghat', email: 'puja@inkwell.com', mobile: '+91 98765 43210', password: 'puja@1210', role: 'Author', bio: 'Technical writer and full-stack developer who loves explaining cloud and database architectures.' },
  { username: 'kalyani', fullName: 'Kalyani Darekar', email: 'kalyani@inkwell.com', mobile: '+91 98765 43210', password: 'puja@1210', role: 'Author', bio: 'UI/UX designer focused on spatial computing layouts, dark theme contrasts, and typography guides.' },
  { username: 'sanskar', fullName: 'Sanskar Dumbare', email: 'sanskar@inkwell.com', mobile: '+91 98765 43210', password: 'puja@1210', role: 'Author', bio: 'Software engineer specializing in compilers, functional programming, and API routes.' },
  { username: 'nilam', fullName: 'Nilam Bhapkar', email: 'nilam@inkwell.com', mobile: '+91 98765 43210', password: 'puja@1210', role: 'Author', bio: 'Content specialist focusing on corporate marketing strategies, growth cycles, and remote work balance.' },
  { username: 'shreyas', fullName: 'Shreyas Nikam', email: 'shreyas@inkwell.com', mobile: '+91 98765 43210', password: 'puja@1210', role: 'Author', bio: 'AI researcher training deep learning classifiers, visual segmentation engines, and NLP tools.' },
  { username: 'mangesh', fullName: 'Mangesh Kanase', email: 'mangesh@inkwell.com', mobile: '+91 98765 43210', password: 'puja@1210', role: 'Author', bio: 'Cloud architect scaling global container clusters, edge load balancers, and multi-cloud setups.' },
  { username: 'omkar', fullName: 'Omkar Deshmukh', email: 'omkar@inkwell.com', mobile: '+91 98765 43210', password: 'puja@1210', role: 'Author', bio: 'DevOps engineer automating deployment pipelines, IaC scripting, and metric monitors.' },
  { username: 'janhvi', fullName: 'Janhvi Birajdar', email: 'janhvi@inkwell.com', mobile: '+91 98765 43210', password: 'puja@1210', role: 'Author', bio: 'Business strategist modeling requirements, user journey maps, and digital transitions.' }
];

const posts = [
  {
    _id: 'p_1',
    authorId: 'a_puja',
    title: 'The Future of Artificial Intelligence',
    body: 'Artificial Intelligence is shifting from narrow helper scripts into robust multi-agent systems. In the near future, the integration of quantum architectures with deep neural network arrays will allow businesses to make predictive logistics decisions instantly.\n\nOptimizing paths, compiling code, and translating user intent will happen in real-time. Puja Davghat is researching cognitive layers that interface with cloud edge APIs, providing zero-latency processing capabilities.',
    category: 'Artificial Intelligence',
    tags: ['AI', 'Neural Networks', 'Future'],
    createdAt: new Date('2026-03-01T10:00:00Z'),
    readTime: '6 Min',
    likes: ['visitor_1', 'visitor_2'],
    comments: [
      { author: 'Shreyas Nikam', text: 'Amazing analysis! Multi-agent systems are definitely the way forward.', date: new Date('2026-03-01T15:00:00Z') }
    ]
  },
  {
    _id: 'p_2',
    authorId: 'a_kalyani',
    title: 'Designing User Experiences for Tomorrow',
    body: 'Great web layouts go beyond choosing vibrant colors. Designing for tomorrow requires a focus on accessibility (a11y), responsive clamp typography, and dark-theme contrasts.\n\nKalyani Darekar highlights that using translucent cards (glassmorphism) and backdrop filters creates a natural layer hierarchy on the screen, improving eye tracking. Make sure contrasts are at least 4.5:1 to avoid reader eye fatigue.',
    category: 'Technology Trends',
    tags: ['UI/UX', 'Design', 'A11y'],
    createdAt: new Date('2026-03-03T11:00:00Z'),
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
    createdAt: new Date('2026-03-05T09:00:00Z'),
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
    createdAt: new Date('2026-03-07T14:00:00Z'),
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
    createdAt: new Date('2026-03-09T08:00:00Z'),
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
    createdAt: new Date('2026-03-11T12:00:00Z'),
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
    createdAt: new Date('2026-03-13T16:00:00Z'),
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
    createdAt: new Date('2026-03-15T13:00:00Z'),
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
    createdAt: new Date('2026-03-17T11:00:00Z'),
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
    createdAt: new Date('2026-03-19T10:00:00Z'),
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
    createdAt: new Date('2026-03-21T09:00:00Z'),
    readTime: '6 Min',
    likes: ['visitor_1', 'visitor_4'],
    comments: []
  },
  {
    _id: 'p_12',
    authorId: 'a_mangesh',
    title: 'Scaling Containerized Microservices',
    body: 'Deploying high-availability applications requires container isolation. Dockerizing codebase instances, scripting replica sets in YAML files, and managing routing gateways with load balancers prevents system downtime.\n\nMangesh Kanase writes that setting up memory resource limits per container prevents memory leakage from crashing node clusters.',
    category: 'Cloud Computing',
    tags: ['Kubernetes', 'Docker', 'DevOps'],
    createdAt: new Date('2026-03-23T14:00:00Z'),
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
    createdAt: new Date('2026-03-25T11:00:00Z'),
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
    createdAt: new Date('2026-03-27T16:00:00Z'),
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
    createdAt: new Date('2026-03-29T10:00:00Z'),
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
    createdAt: new Date('2026-03-31T13:00:00Z'),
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
    createdAt: new Date('2026-04-02T11:00:00Z'),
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
    createdAt: new Date('2026-04-04T09:00:00Z'),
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
    createdAt: new Date('2026-04-06T15:00:00Z'),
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
    createdAt: new Date('2026-04-08T12:00:00Z'),
    readTime: '6 Min',
    likes: ['visitor_2', 'visitor_6'],
    comments: []
  }
];

module.exports = { authors, posts };
