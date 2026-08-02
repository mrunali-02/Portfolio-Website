import { Project, SkillCategory, Internship, Education, Certification, Achievement, StatItem } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Mrunali Chandrakant Sonje',
  title: 'Full Stack & AI Developer',
  email: 'mrunalisonje02@gmail.com',
  location: 'Mumbai, Maharashtra, India',
  profileImage: '/assets/mrunali-photo.jpg',
  resumeUrl: '/assets/resume/Mrunali_Sonje_Resume.pdf',
  github: 'https://github.com/mrunali-02',
  linkedin: 'https://www.linkedin.com/in/mrunali-sonje-a16202288/',
  typingRoles: [
    'Information Technology Student',
    'Full Stack Developer',
    'MERN Stack Developer',
    'Python Developer',
    'Machine Learning Enthusiast',
    'AI Developer',
    'Data Analytics Enthusiast',
    'Future Software Engineer',
  ],
  bio: 'Passionate Information Technology student specializing in Full Stack Development, Machine Learning, and AI-powered applications. I enjoy transforming real-world problems into scalable software solutions through modern web technologies, intelligent systems, and data-driven innovation.',
  vision: 'My vision is to become a Software Engineer building AI-powered products that improve people\'s lives. I aspire to work on scalable web applications, intelligent systems, cloud-native software, and innovative technology solutions while continuously learning and contributing to impactful products.',
  cgpa: '8.64',
  college: 'Datta Meghe College of Engineering (DMCE), Mumbai University',
  degree: 'Bachelor of Engineering in Information Technology',
  graduationYear: '2023–2027',
};

export const PROJECTS: Project[] = [
  {
    id: 'ayurinsight',
    title: 'AyurInsight',
    subtitle: 'Machine Learning Ayurvedic Dosha Predictor',
    category: 'Machine Learning',
    description: 'Machine Learning-powered web application that predicts Ayurvedic body constitution (Dosha - Vata, Pitta, Kapha) using supervised learning models, clustering techniques, and association rule mining.',
    tags: ['React', 'Flask', 'Machine Learning', 'Chart.js', 'Python', 'Scikit-Learn'],
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/mrunali-02',
    liveUrl: 'https://ayurinsight.vercel.app',
    featured: true,
    features: [
      'Interactive questionnaires predicting primary and secondary Prakriti / Dosha',
      'Supervised classification models trained on health & physiological parameters',
      'Clustering & Association Rule Mining to uncover holistic lifestyle recommendations',
      'Interactive visual dashboards rendered with Chart.js',
      'Flask REST API backend connected to React frontend',
    ],
    challenges: [
      'Handling imbalanced questionnaire response datasets and normalizing categorical inputs',
      'Optimizing clustering model hyper-parameters for clinical accuracy and swift real-time API response times',
    ],
    learnings: [
      'Mastered feature engineering techniques for healthcare data preprocessing',
      'Implemented end-to-end integration between Flask Python backend and React frontend',
    ],
    metrics: '94.2% Prediction Accuracy',
  },
  {
    id: 'loksetu-ml',
    title: 'LokSetu with ML',
    subtitle: 'AI Citizen Grievance Management Platform',
    category: 'AI & Cloud',
    description: 'AI-powered citizen grievance management platform integrating machine learning for automated complaint categorization, sentiment analysis, priority routing, and resolution tracking.',
    tags: ['React', 'Flask', 'Python', 'Machine Learning', 'NLP', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/mrunali-02',
    liveUrl: 'https://loksetu-ml.vercel.app',
    featured: true,
    features: [
      'Automated NLP classification of municipal grievances into administrative departments',
      'Real-time priority scoring algorithm based on urgency keywords and citizen votes',
      'Interactive dashboard for municipal officials to manage and resolve complaints',
      'Citizen tracking portal with instant status updates and email notifications',
    ],
    challenges: [
      'Building robust multilingual text preprocessing for regional complaint descriptions',
      'Ensuring low latency response during concurrent complaint submissions',
    ],
    learnings: [
      'Implemented custom NLP text tokenization and TF-IDF feature extraction pipelines',
      'Designed responsive admin and citizen portals with seamless user UX',
    ],
    metrics: 'Reduced grievance sorting time by 80%',
  },
  {
    id: 'retail-analytics',
    title: 'Retail Sales Analytics Dashboard',
    subtitle: 'Interactive Business Intelligence & Data Visualization',
    category: 'Data Analytics',
    description: 'Interactive analytics dashboard providing actionable retail sales insights, customer segmentation, trend forecasting, and business intelligence visualizations.',
    tags: ['Python', 'Pandas', 'Streamlit', 'Data Analytics', 'Matplotlib', 'Seaborn'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/mrunali-02',
    liveUrl: 'https://retail-sales-dashboard.streamlit.app',
    featured: true,
    features: [
      'Interactive KPI counters for total revenue, profit margin, and customer retention',
      'Dynamic filtering by time period, product category, region, and customer demographics',
      'Automated outlier detection and seasonal sales trend analysis',
      'Streamlit web interface for instant data exploration',
    ],
    challenges: [
      'Wrangling dirty multi-source retail CSV datasets with missing records and duplicates',
      'Optimizing Pandas aggregation queries for responsive UI filtering',
    ],
    learnings: [
      'Enhanced mastery in Pandas data manipulation and complex groupby operations',
      'Built intuitive data storytelling interfaces using Streamlit components',
    ],
    metrics: 'Analyzed 100K+ transactional records',
  },
  {
    id: 'titanic-survival',
    title: 'Titanic Survival Prediction',
    subtitle: 'Comparative ML Classification Web App',
    category: 'Machine Learning',
    description: 'Machine Learning project predicting Titanic passenger survival using multiple supervised learning algorithms evaluated through an interactive Streamlit application.',
    tags: ['Python', 'Scikit-Learn', 'Streamlit', 'Pandas', 'NumPy'],
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/mrunali-02',
    liveUrl: 'https://titanic-ml-prediction.streamlit.app',
    featured: false,
    features: [
      'Comparative evaluation of Logistic Regression, Decision Trees, Random Forests, and SVM',
      'Interactive feature input sliders allowing users to simulate custom passenger scenarios',
      'ROC-AUC curves and Confusion Matrix visualization graphs',
    ],
    challenges: [
      'Imputing missing age and cabin values effectively without introducing target leakage',
    ],
    learnings: [
      'Hands-on experience with cross-validation and hyper-parameter tuning via GridSearchCV',
    ],
    metrics: '85.6% Test Set Accuracy',
  },
  {
    id: 'hr-management-system',
    title: 'HR Management System',
    subtitle: 'Full Stack Enterprise Employee & Attendance Platform',
    category: 'Full Stack',
    description: 'Full Stack enterprise web application for employee management, secure authentication, attendance tracking, payroll overview, and organizational workflows.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'REST API'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/mrunali-02',
    featured: true,
    features: [
      'Role-based Access Control (RBAC) for HR Managers, Department Heads, and Employees',
      'Employee onboarding, leave management, and daily attendance recording',
      'MySQL relational database schema with foreign keys and optimized queries',
      'RESTful API architecture built with Express.js and Node.js',
    ],
    challenges: [
      'Designing relational database constraints for complex leave and attendance policies',
      'Securing API endpoints using JWT authentication tokens and passkey encryption',
    ],
    learnings: [
      'Architected scalable backend REST APIs using Node.js and Express',
      'Built reusable React components with state management and form validations',
    ],
    metrics: 'Developed during Internship at Vivekanand Technologies',
  },
  {
    id: 'smartttend',
    title: 'Smartttend (Upcoming)',
    subtitle: 'AI-Powered Smart Attendance & Analytics Platform',
    category: 'AI & Cloud',
    isUpcoming: true,
    description: 'Next-gen AI-powered attendance management platform featuring automated timetable parsing, predictive attendance analytics, Google OAuth, and smart notification reminders.',
    tags: ['React', 'Firebase', 'Clerk', 'AI', 'Tailwind CSS', 'PWA'],
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
    githubUrl: 'https://github.com/mrunali-02',
    featured: true,
    features: [
      'AI OCR schedule parsing from uploaded class timetables',
      'Predictive safety calculator warning students before attendance falls below thresholds',
      'Google & Clerk Authentication integration',
      'Progressive Web App (PWA) offline support',
    ],
    challenges: [
      'Implementing high-accuracy OCR text extraction from unstructured timetable images',
    ],
    learnings: [
      'Leveraging cloud-native authentication services and mobile-first PWA caching',
    ],
    metrics: 'In Active Development',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    iconName: 'Code',
    skills: [
      { name: 'Python', level: 92, highlight: true },
      { name: 'JavaScript', level: 90, highlight: true },
      { name: 'TypeScript', level: 85, highlight: true },
      { name: 'Java', level: 82 },
      { name: 'SQL', level: 88, highlight: true },
    ],
  },
  {
    title: 'Frontend Development',
    iconName: 'Layout',
    skills: [
      { name: 'React.js', level: 94, highlight: true },
      { name: 'Vite', level: 90 },
      { name: 'Tailwind CSS', level: 95, highlight: true },
      { name: 'Framer Motion', level: 88, highlight: true },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'Responsive UI', level: 94 },
    ],
  },
  {
    title: 'Backend Development',
    iconName: 'Server',
    skills: [
      { name: 'Node.js', level: 88, highlight: true },
      { name: 'Express.js', level: 89, highlight: true },
      { name: 'Flask', level: 86, highlight: true },
      { name: 'Django', level: 78 },
      { name: 'REST APIs', level: 92, highlight: true },
    ],
  },
  {
    title: 'Databases & Cloud',
    iconName: 'Database',
    skills: [
      { name: 'MySQL', level: 88, highlight: true },
      { name: 'MongoDB', level: 86, highlight: true },
      { name: 'Firebase', level: 84 },
    ],
  },
  {
    title: 'Machine Learning & AI',
    iconName: 'Brain',
    skills: [
      { name: 'Scikit-Learn', level: 89, highlight: true },
      { name: 'Pandas', level: 92, highlight: true },
      { name: 'NumPy', level: 90 },
      { name: 'Matplotlib / Seaborn', level: 87 },
      { name: 'Streamlit', level: 94, highlight: true },
      { name: 'Classification Models', level: 88 },
      { name: 'Clustering & Mining', level: 85 },
      { name: 'Prompt Engineering', level: 90 },
    ],
  },
  {
    title: 'Tools & Ecosystem',
    iconName: 'Wrench',
    skills: [
      { name: 'Git & GitHub', level: 92, highlight: true },
      { name: 'VS Code', level: 95 },
      { name: 'Postman', level: 90 },
      { name: 'Render', level: 86 },
      { name: 'Vercel', level: 92, highlight: true },
    ],
  },
  {
    title: 'Core Computer Science',
    iconName: 'Cpu',
    skills: [
      { name: 'Data Structures & Algorithms', level: 86, highlight: true },
      { name: 'Object-Oriented Programming (OOP)', level: 90, highlight: true },
      { name: 'DBMS', level: 88 },
      { name: 'Operating Systems', level: 84 },
      { name: 'Computer Networks', level: 82 },
      { name: 'Software Engineering', level: 88 },
    ],
  },
];

export const INTERNSHIPS: Internship[] = [
  {
    id: 'vivekanand-tech',
    role: 'Full Stack Development Intern',
    company: 'Vivekanand Technologies',
    location: 'Mumbai, India',
    period: 'December 2025',
    duration: '1 Month',
    type: 'On-site / Hybrid',
    badge: 'Latest Internship',
    responsibilities: [
      'Developed end-to-end features for enterprise HR Management System using React and backend services.',
      'Designed responsive, accessible user interfaces following high usability standards.',
      'Integrated RESTful backend API endpoints for employee profile authentication and daily attendance.',
      'Designed relational database schema tables and query handlers for data consistency.',
      'Participated in daily standups, code reviews, and cross-functional team collaboration.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MySQL', 'REST API', 'Git'],
  },
  {
    id: 'mernix-consulting',
    role: 'MERN Stack Developer Intern',
    company: 'Mernix Consulting',
    location: 'Remote',
    period: 'July 2025 – August 2025',
    duration: '2 Months',
    type: 'Remote',
    badge: 'MERN Specialization',
    responsibilities: [
      'Engineered scalable web applications using the MongoDB, Express.js, React, and Node.js stack.',
      'Constructed REST APIs with secure data routing, error handling middleware, and CORS policies.',
      'Managed MongoDB Atlas collections, indexing strategies, and aggregation pipelines.',
      'Delivered pixel-perfect mobile-first components optimized for cross-browser performance.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS'],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    institution: 'Datta Meghe College of Engineering (DMCE)',
    degree: 'Bachelor of Engineering (B.E.)',
    stream: 'Information Technology',
    period: '2023 – 2027',
    cgpa: '8.64',
    highlights: [
      'Current CGPA: 8.64 / 10.0',
      'Affiliated with Mumbai University',
      'Active member in technical & coding societies',
      'Consistently performing in top percentile of IT department',
    ],
  },
  {
    institution: 'B. K. Birla College of Arts, Science & Commerce',
    degree: 'Higher Secondary Certificate (HSC)',
    stream: 'Science / IT',
    period: '2021 – 2023',
    percentage: 'Distinction',
    highlights: [
      'Focused on Mathematics, Physics, Chemistry, and Information Technology',
      'Built strong foundational programming concepts in C++ and Web Basics',
    ],
  },
  {
    institution: 'Sri Vani Vidyashala High School',
    degree: 'Secondary School Certificate (SSC)',
    stream: 'General Education',
    period: '2021',
    percentage: 'Distinction',
    highlights: [
      'Achieved academic excellence award',
      'Active participant in science exhibitions and mathematics Olympiads',
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-python',
    title: 'Python Programming Masterclass',
    issuer: 'Professional Certification',
    date: '2024',
    badgeColor: 'from-blue-500 to-cyan-400',
    skillsCovered: ['Python', 'OOP', 'Data Structures', 'File Handling'],
  },
  {
    id: 'cert-ml',
    title: 'Machine Learning & Predictive Modeling',
    issuer: 'AI Institute',
    date: '2024',
    badgeColor: 'from-purple-500 to-pink-500',
    skillsCovered: ['Supervised Learning', 'Scikit-Learn', 'Feature Engineering', 'Model Evaluation'],
  },
  {
    id: 'cert-fullstack',
    title: 'Full Stack Web Development',
    issuer: 'Tech Academy',
    date: '2025',
    badgeColor: 'from-emerald-400 to-teal-600',
    skillsCovered: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
  },
  {
    id: 'cert-mern',
    title: 'MERN Stack Development Specialization',
    issuer: 'Mernix Consulting',
    date: '2025',
    badgeColor: 'from-cyan-400 to-blue-600',
    skillsCovered: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  },
  {
    id: 'cert-data-analytics',
    title: 'Data Analytics & Business Intelligence',
    issuer: 'Analytics Portal',
    date: '2024',
    badgeColor: 'from-amber-400 to-orange-500',
    skillsCovered: ['Pandas', 'Streamlit', 'Data Visualization', 'EDA'],
  },
];

export const STATS: StatItem[] = [
  {
    label: 'Projects Completed',
    value: 12,
    suffix: '+',
    icon: 'FolderGit2',
    description: 'Full stack, ML models, and analytics applications built',
  },
  {
    label: 'Current CGPA',
    value: 8.64,
    suffix: '',
    icon: 'GraduationCap',
    description: 'BE IT at Datta Meghe College of Engineering',
  },
  {
    label: 'GitHub Commits',
    value: 450,
    suffix: '+',
    icon: 'GitCommit',
    description: 'Consistent daily open-source & private contributions',
  },
  {
    label: 'ML Models Built',
    value: 8,
    suffix: '+',
    icon: 'BrainCircuit',
    description: 'Classification, clustering & association rule models',
  },
  {
    label: 'Technologies Mastered',
    value: 20,
    suffix: '+',
    icon: 'Cpu',
    description: 'Languages, frameworks, databases, and DevOps tools',
  },
  {
    label: 'Internships Completed',
    value: 2,
    suffix: '',
    icon: 'Briefcase',
    description: 'Vivekanand Technologies & Mernix Consulting',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Full Stack Intern at Vivekanand Tech',
    category: 'Experience',
    description: 'Selected for competitive internship to build enterprise HR management solutions.',
    icon: 'Briefcase',
  },
  {
    id: 'ach-2',
    title: 'MERN Stack Intern at Mernix',
    category: 'Experience',
    description: 'Successfully engineered cloud MongoDB & Express REST endpoints.',
    icon: 'Code',
  },
  {
    id: 'ach-3',
    title: 'AyurInsight Machine Learning Project',
    category: 'Innovation',
    description: 'Architected innovative Ayurvedic Dosha prediction system using supervised & clustering ML algorithms.',
    icon: 'Brain',
  },
  {
    id: 'ach-4',
    title: 'LokSetu AI Citizen Grievance Platform',
    category: 'Social Impact',
    description: 'Created AI platform simplifying municipal complaint routing via NLP model.',
    icon: 'ShieldCheck',
  },
  {
    id: 'ach-5',
    title: 'High Academic Performance (8.64 CGPA)',
    category: 'Academics',
    description: 'Maintained top academic standing in Information Technology at DMCE Mumbai University.',
    icon: 'Award',
  },
  {
    id: 'ach-6',
    title: 'Active GitHub Contributor',
    category: 'Open Source',
    description: 'Regular open source project releases and clean code practices.',
    icon: 'GitBranch',
  },
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    quote: 'Mrunali demonstrated exceptional proficiency in Full Stack Development during her internship. Her work on our HR Management System was clean, modular, and delivered well ahead of deadlines.',
    author: 'Tech Lead / Internship Supervisor',
    company: 'Vivekanand Technologies',
    role: 'Senior Software Architect',
    rating: 5,
  },
  {
    id: 't-2',
    quote: 'An outstanding quick learner! Mrunali mastered MERN stack REST integrations and database optimizations effortlessly. Her dedication to clean code and user UI excellence is commendable.',
    author: 'Engineering Manager',
    company: 'Mernix Consulting',
    role: 'MERN Stack Lead',
    rating: 5,
  },
  {
    id: 't-3',
    quote: 'Mrunali possesses a rare combination of strong analytical skills for Machine Learning and practical web development capabilities. Projects like AyurInsight highlight her problem-solving capability.',
    author: 'Senior Faculty Member',
    company: 'DMCE Mumbai University',
    role: 'Professor, Dept of IT',
    rating: 5,
  },
];

export const AI_CHAT_FAQS = [
  {
    keywords: ['who', 'about', 'mrunali', 'bio', 'intro'],
    response: "I'm Mrunali Chandrakant Sonje, an IT student at Datta Meghe College of Engineering (Mumbai University) with an 8.64 CGPA. I specialize in Full Stack Web Development (MERN, React, Node) and Machine Learning (Python, Flask, Scikit-Learn)!",
  },
  {
    keywords: ['cgpa', 'marks', 'education', 'college', 'gpa'],
    response: "Mrunali maintains a stellar 8.64 CGPA in Bachelor of Engineering (Information Technology) at Datta Meghe College of Engineering, Mumbai University (2023–2027). She also completed HSC at B.K. Birla College and SSC at Sri Vani Vidyashala with Distinction!",
  },
  {
    keywords: ['project', 'ayurinsight', 'loksetu', 'projects', 'dosha'],
    response: "Mrunali's top projects include:\n1. **AyurInsight**: ML-powered Ayurvedic Dosha predictor (React, Flask, Scikit-Learn)\n2. **LokSetu with ML**: AI citizen grievance portal\n3. **HR Management System**: Full stack employee platform built during her internship\n4. **Retail Analytics Dashboard**: Streamlit sales BI dashboard\n5. **Smartttend**: Upcoming AI attendance tracker!",
  },
  {
    keywords: ['internship', 'experience', 'work', 'vivekanand', 'mernix'],
    response: "Mrunali has completed 2 internships:\n- **Full Stack Development Intern** at Vivekanand Technologies (Dec 2025) - Built HR Management System.\n- **MERN Stack Developer Intern** at Mernix Consulting (July–Aug 2025) - Engineered MERN applications & REST APIs.",
  },
  {
    keywords: ['skill', 'python', 'react', 'tech', 'stack', 'languages'],
    response: "Mrunali's core technical stack includes:\n- **Languages**: Python, JavaScript, TypeScript, Java, SQL\n- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion\n- **Backend**: Node.js, Express.js, Flask, Django, REST APIs\n- **Databases**: MySQL, MongoDB, Firebase\n- **ML/AI**: Scikit-Learn, Pandas, NumPy, Streamlit, NLP",
  },
  {
    keywords: ['contact', 'email', 'hire', 'reach', 'linkedin', 'github'],
    response: "You can reach Mrunali directly via email at **mrunalisonje02@gmail.com**, connect on LinkedIn at [Mrunali Sonje](https://www.linkedin.com/in/mrunali-sonje-a16202288/), or check out her GitHub at [mrunali-02](https://github.com/mrunali-02)!",
  },
];
