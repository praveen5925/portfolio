import heroPortrait from '../assets/hero-portrait.jpg';
import systemZeroImg from '../assets/projects/system-zero.jpg';
import aeternitasImg from '../assets/projects/aeternitas.jpg';
import contactBookImg from '../assets/projects/contact-book.jpg';
import personalPortfolioImg from '../assets/projects/personal-portfolio.jpg';

/**
 * Single source of truth for Praveen Sahu's portfolio content.
 * Synced directly from Praveen_Sahu_MERN_Resume_Campus_Photo.pdf.
 */

export const PROFILE = {
  firstName: 'Praveen',
  lastName: 'Sahu',
  fullName: 'Praveen Sahu',
  role: 'Full Stack Developer · MERN Stack & Java',
  availability: 'Open to work',
  location: 'Mandideep, Madhya Pradesh',
  email: 'praveensahu5925@gmail.com',
  emailPlaceholder: 'praveensahu5925@gmail.com',
  phone: '+91 9329962152',
  phoneHref: 'tel:+919329962152',
  githubUrl: 'https://github.com/praveen5925',
  githubLabel: 'github.com/praveen5925',
  linkedinUrl: 'https://www.linkedin.com/in/praveen-sahu-268981310/',
  linkedinLabel: 'linkedin.com/in/praveen-sahu',
  cvUrl: `${import.meta.env.BASE_URL}assets/Praveen_Sahu_CV.pdf`,
  cvFilename: 'Praveen_Sahu_Resume.pdf',
  heroPortrait,
  graduationYear: '2027',
  graduationNote: '2023–2027 · CGPA 7.2 / 10 (up to 5th Sem)',
  summaryBio:
    'Computer Science & Engineering undergraduate (2023–2027) with strong core CS fundamentals (DSA, OOP, DBMS) and hands-on experience building full-stack web applications using the MERN Stack and Java. Skilled in designing RESTful APIs, implementing JWT authentication, managing state with Redux Toolkit, and integrating Razorpay payment workflows. Applies structured problem-solving and prompt engineering / agentic workflows to build clean, maintainable, and responsive software.',
};

export const SUMMARY_STATS = [
  { value: '7.2', label: 'CGPA / 10 (up to 5th Sem)' },
  { value: 'MERN', label: 'Full-Stack & Java focus' },
  { value: '2027', label: 'B.Tech CSE graduation' },
];

export const KEY_STRENGTHS = [
  {
    id: 'delivery',
    title: 'End-to-End Full-Stack Delivery',
    description:
      'Experience building apps from MongoDB schemas and REST APIs through JWT auth, Razorpay checkout, and Redux Toolkit state.',
  },
  {
    id: 'foundation',
    title: 'Balanced CS & Web Foundation',
    description:
      'Combines Java, DSA, OOP, and DBMS fundamentals with practical MERN Stack development for enterprise and product roles.',
  },
  {
    id: 'problem-solving',
    title: 'Structured Problem-Solving',
    description:
      'Applies modular architecture, disciplined debugging, and foundational prompt engineering / agentic workflows to build efficiently.',
  },
];

export const TOOL_STACK = [
  { id: 'html', name: 'HTML5' },
  { id: 'css', name: 'CSS3' },
  { id: 'js', name: 'JavaScript' },
  { id: 'react', name: 'React.js' },
  { id: 'vite', name: 'Vite' },
  { id: 'redux', name: 'Redux Toolkit' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'node', name: 'Node.js' },
  { id: 'express', name: 'Express.js' },
  { id: 'mongodb', name: 'MongoDB' },
  { id: 'mysql', name: 'MySQL' },
  { id: 'java', name: 'Java' },
  { id: 'cpp', name: 'C++' },
  { id: 'git', name: 'Git' },
];

export const ADDITIONAL_SKILLS = [
  'RESTful APIs',
  'JWT Authentication',
  'Middleware Architecture',
  'Mongoose (ODM)',
  'Framer Motion',
  'GSAP',
  'Bootstrap',
  'C',
  'Postman',
  'VS Code',
  'Render',
  'Razorpay API',
  'DSA',
  'OOP',
  'DBMS',
  'Prompt Engineering',
  'Agentic Workflows',
];

export const SKILL_FOCUS_BARS = [
  {
    label: 'Frontend',
    percent: 88,
    detail: 'React.js, Vite, Redux Toolkit, Tailwind CSS, Framer Motion, Bootstrap, HTML5, CSS3',
  },
  {
    label: 'Backend & APIs',
    percent: 82,
    detail: 'Node.js, Express.js, RESTful APIs, JWT Auth, Middleware Architecture',
  },
  {
    label: 'Databases',
    percent: 78,
    detail: 'MongoDB, Mongoose (ODM), MySQL',
  },
  {
    label: 'Languages & CS',
    percent: 74,
    detail: 'Java, JavaScript (ES6+), C, C++ · DSA, OOP, DBMS',
  },
];

export const EDUCATION_LIST = [
  {
    id: 'btech',
    title: 'Bansal College of Engineering, Mandideep',
    subtitle: 'B.Tech in Computer Science & Engineering',
    meta: '2023 – 2027 · CGPA: 7.2 / 10 (up to 5th Sem)',
  },
  {
    id: 'class-12',
    title: 'Class XII (Senior Secondary), MP Board',
    subtitle: 'Higher Secondary Education',
    meta: '73.4%',
  },
  {
    id: 'class-10',
    title: 'Class X (Secondary), MP Board',
    subtitle: 'Secondary Education',
    meta: '87.0%',
  },
];

export const CERTIFICATIONS_LIST = [
  {
    id: 'naviotech',
    title: 'Web Development Training — Naviotech',
    subtitle: 'Full-stack web development training program',
    meta: '2026',
  },
  {
    id: 'apna-college',
    title: 'Java & Data Structures and Algorithms (DSA) — Apna College',
    subtitle: 'Core Java & DSA certification',
    meta: '2025',
  },
];

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'Frontend / UI', 'Database'];

export const PROJECTS = [
  {
    id: 'aeternitas',
    index: '01',
    title: 'AETERNITAS',
    category: 'Full-Stack',
    subtitle: 'Luxury Jewellery E-Commerce Platform · Full Stack (MERN)',
    image: aeternitasImg,
    shortSummary:
      'Full-stack luxury jewellery e-commerce platform with JWT authentication, Redux Toolkit state, Mongoose schemas, and Razorpay checkout integration.',
    about:
      'Engineered a full-stack luxury jewellery storefront using the MERN stack. Focused on responsive editorial presentation, secure authentication and protected API routes, client-side state orchestration with Redux Toolkit, and online checkout via Razorpay.',
    highlights: [
      'Engineered a full-stack luxury e-commerce platform with responsive interfaces built using React.js, Vite, and Tailwind CSS.',
      'Implemented secure user authentication and protected API routes using JWT and modular Express.js middleware.',
      'Integrated the Razorpay payment gateway for online checkout transactions and structured order-processing workflows.',
      'Managed client-side state via Redux Toolkit alongside RESTful APIs and MongoDB models using Mongoose schemas.',
    ],
    tech: ['React.js', 'Vite', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Razorpay'],
    status: 'Featured MERN flagship project on resume.',
    githubUrl: 'https://github.com/praveen5925/aeternitas',
    liveUrl: '',
  },
  {
    id: 'mern-crud',
    index: '02',
    title: 'MERN Stack CRUD App',
    category: 'Database',
    subtitle: 'Full-Stack Contact & Record Management · MERN',
    image: contactBookImg,
    shortSummary:
      'End-to-end MERN web application implementing modular Express REST APIs, reusable middleware, and structured MongoDB CRUD workflows.',
    about:
      'Developed a full-stack web application supporting Create, Read, Update, and Delete (CRUD) operations end to end—designed around predictable RESTful endpoints and clean MongoDB schema modeling.',
    highlights: [
      'Developed a full-stack web application supporting Create, Read, Update, and Delete (CRUD) operations end to end.',
      'Built modular Express.js routes and reusable middleware to structure RESTful endpoints and maintain predictable data flow.',
      'Designed structured MongoDB schema models to preserve data integrity and support efficient CRUD queries.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'RESTful APIs'],
    status: 'Completed full-stack CRUD project featured on resume.',
    githubUrl: 'https://github.com/praveen5925/contact-book-mongodb',
    liveUrl: '',
  },
  {
    id: 'system-zero',
    index: '03',
    title: 'SYSTEM ZERO',
    category: 'Full-Stack',
    subtitle: 'AI-Powered RPG Life Management Platform',
    image: systemZeroImg,
    shortSummary:
      'An AI-powered RPG-style life management platform that frames personal habits, goals, and progression like a game.',
    about:
      'SYSTEM ZERO turns everyday personal productivity into an RPG-inspired progression system. It explores how gamified quests, structured tracking, and AI assistance can make habit building and goal management more motivating and cohesive.',
    highlights: [
      'RPG-style life management concept with quests and level progression',
      'AI-assisted planning and structured tracking workflow',
      'Dark, high-contrast interface direction built for focused daily check-ins',
    ],
    tech: ['Full-Stack', 'AI Workflow', 'JavaScript', 'React'],
    status: 'Personal project exploring gamified productivity & agentic workflows.',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'personal-portfolio',
    index: '04',
    title: 'Personal Portfolio',
    category: 'Frontend / UI',
    subtitle: 'Interactive Desktop Experience · React & GSAP',
    image: personalPortfolioImg,
    shortSummary:
      'An interactive desktop-inspired personal portfolio experience built with React, Vite, CSS, and GSAP animations.',
    about:
      'This frontend showcase explores an interactive desktop-style web experience using React and Vite paired with custom CSS and GSAP motion. It highlights creative UI engineering, responsive layout craft, and fluid state transitions.',
    highlights: [
      'Built with React, Vite, custom Vanilla CSS, and GSAP animation timelines',
      'Interactive desktop-inspired navigation and layered window presentation',
      'Focused on crisp visual polish, smooth transitions, and responsive performance',
    ],
    tech: ['React', 'Vite', 'CSS', 'GSAP'],
    status: 'Interactive React + GSAP showcase built with Vite.',
    githubUrl: '',
    liveUrl: '',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'summary', label: 'Summary' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'links', label: 'Links' },
];
