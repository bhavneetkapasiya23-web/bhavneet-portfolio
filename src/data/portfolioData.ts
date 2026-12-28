import avatarImg from '../assets/images/IMG_6003.JPG (3).jpeg';
import portraitFullImg from '../assets/images/IMG_6003.JPG.jpeg';
import aiBuilderImg from '../assets/images/project_ai_builder_1788079318903.jpg';
import stockDashImg from '../assets/images/project_stock_dash_1788079332325.jpg';
import observabilityImg from '../assets/images/project_observability_1788079347570.jpg';
import { Project, SkillCategory, EducationItem, CertificationItem, CoreStrength, ExperienceItem } from '../types';

export const personalInfo = {
  name: 'Bhavneet',
  fullName: 'Bhavneet Kapasiya',
  title: 'Software Engineer | Full-Stack Developer | AI-Integrated Web Applications',
  shortBio: 'Computer Science undergraduate specializing in Artificial Intelligence with hands-on experience designing, developing, and deploying full-stack web applications, real-time data streams, and AI-driven platforms.',
  location: 'Meerut, Uttar Pradesh, India',
  email: 'bhavneetkapasiya23@gmail.com',
  phone: '+91 7417634695',
  github: 'https://github.com/bhavneetkapasiya23-web',
  githubUsername: 'bhavneetkapasiya23-web',
  avatar: avatarImg,
  fullPortrait: portraitFullImg,
  availability: 'Open to Software Engineer, Full-Stack & AI-focused roles',
  resumeUrl: '/Bhavneet_Resume.pdf',
};

export const stats = [
  { label: 'Projects Built', value: '5+', icon: 'Code2' },
  { label: 'Internship', value: '3 Mos', icon: 'Briefcase' },
  { label: 'Core Technologies', value: '15+', icon: 'Layers' },
  { label: 'Status', value: 'Available', icon: 'Sparkles' },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'kaalstrike-web-dev-intern',
    role: 'Web Developer Intern',
    company: 'Kaalstrike Armament Private Limited',
    companyUrl: 'https://www.kaalstrikearmament.com',
    period: '25 June 2026 – 24 September 2026',
    duration: '3 Months',
    arrangement: 'Remote',
    employmentType: 'Paid Internship',
    cin: 'U71200UP2026PTC240757',
    summary:
      'Completed a 3-month remote paid Web Developer Internship contributing to the development, maintenance, testing, debugging, and continuous improvement of responsive web applications.',
    responsibilities: [
      'Developed and maintained responsive user interfaces using HTML, CSS, and JavaScript.',
      'Created reusable UI components to improve code organization and maintainability.',
      'Implemented website layouts and styling to ensure a consistent user experience across pages.',
      'Integrated frontend components with backend APIs to display dynamic data.',
      'Identified and fixed UI bugs, layout issues, and browser compatibility problems.',
      'Tested website functionality and responsiveness across different screen sizes and devices.',
      'Collaborated with team members to implement design requirements and improve existing website features.',
    ],
    techUsed: ['HTML5', 'CSS3', 'JavaScript', 'Reusable UI Components', 'REST API Integration', 'Cross-Browser Testing'],
    documents: [
      {
        label: 'Experience Letter',
        url: '/assets/aistudio/Bhavneet_Experience_Letter_89b3ef21.pdf',
        issuedDate: 'Issued 28 Sept 2026',
      },
      {
        label: 'Offer Letter',
        url: '/assets/aistudio/BHAVNEET_OFFER_LETTER_54fcf76d.pdf',
        issuedDate: 'Issued 15 June 2026',
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'ai-website-builder',
    title: 'AI Website Builder',
    subtitle: 'Prompt-to-Website Full-Stack Generation Platform',
    year: '2025',
    category: 'Full-Stack',
    description: 'A full-stack AI-powered website generator that converts natural-language prompts into complete deployable websites using OpenRouter API and Stripe credit system.',
    longDescription: 'Engineered an end-to-end web generation platform where users can describe what website they want in natural language. The system synthesizes code, previews live reactive components, manages generation quotas with Stripe billing, and deploys directly to production.',
    highlights: [
      'Developed a full-stack AI website generator converting natural-language prompts into deployable websites via OpenRouter API.',
      'Implemented a credit-based usage and payment system using Stripe for seamless credit purchases.',
      'Implemented secure JWT-based authentication and authorization for user accounts and protected API routes.',
      'Designed relational database models for users, projects, credits, and payment records using PostgreSQL and Prisma ORM on Neon.',
      'Deployed application seamlessly to Vercel with full development-to-production CI/CD lifecycle.'
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'OpenRouter API', 'Stripe API', 'JWT', 'Vercel'],
    image: aiBuilderImg,
    githubUrl: 'https://github.com/bhavneetkapasiya23-web/ai-site-builder',
    liveDemoUrl: 'https://ai-site-builder-2tq6.vercel.app/',
    status: 'Completed',
    featured: true,
  },
  {
    id: 'real-time-stock-dashboard',
    title: 'Real-Time Stock Dashboard',
    subtitle: 'High-Throughput Financial Market Visualizer',
    year: '2025',
    category: 'Real-Time',
    description: 'A high-performance stock market analytics dashboard that streams and renders live price data using WebSockets and Recharts.',
    longDescription: 'Created a real-time financial monitor with sub-second price updates, interactive candlestick & trend visualizations, custom technical indicators, and responsive client-side state buffers to maintain smooth 60fps rendering under heavy streaming loads.',
    highlights: [
      'Developed a responsive stock market dashboard that streams and renders live ticker price data using WebSockets.',
      'Built reusable, strongly typed TypeScript components with Recharts to visualize price trends and historical market movements.',
      'Structured client-side state management for continuous incoming data streams to maintain smooth, jitter-free UI performance.',
      'Configured multi-ticker switching, volume histograms, and responsive alert thresholds.'
    ],
    techStack: ['React.js', 'TypeScript', 'Recharts', 'WebSockets', 'Tailwind CSS', 'Node.js', 'REST APIs'],
    image: stockDashImg,
    githubUrl: 'https://github.com/bhavneetkapasiya23-web/live-stock-dashboard',
    liveDemoUrl: 'https://live-stock-dashboard-tau.vercel.app/',
    status: 'Completed',
    featured: true,
  },
  {
    id: 'ai-observability-platform',
    title: 'AI-Powered Observability Platform',
    subtitle: 'Intelligent Microservice Telemetry & Anomaly Analysis',
    year: '2026',
    category: 'AI & ML',
    description: 'An AI-assisted cloud observability dashboard (GleanInsights) for system metrics, microservice distributed logs, and automated root-cause anomaly detection.',
    longDescription: 'Engineered a next-generation cloud monitoring platform (GleanInsights) that ingests distributed metrics and logs across microservices, leveraging AI models to automatically pinpoint root causes of performance regressions and anomalies.',
    highlights: [
      'Developed an AI-assisted cloud observability dashboard for system metrics, distributed logs, and microservice health.',
      'Built a responsive component-driven React & TypeScript interface with modular telemetry widgets and latency heatmaps.',
      'Integrated AI-powered anomaly detection and automated root-cause analysis for accelerated incident triage.',
      'Architected real-time system health metrics with customizable alert thresholds and error rate tracking.'
    ],
    techStack: ['React.js', 'Tailwind CSS', 'TypeScript', 'AI Anomaly Detection', 'REST APIs', 'System Architecture'],
    image: observabilityImg,
    githubUrl: 'https://github.com/bhavneetkapasiya23-web/Glean-Insights',
    liveDemoUrl: 'https://gleaninsights.vercel.app',
    status: 'Completed',
    featured: true,
  },
  {
    id: 'invoiceflow',
    title: 'InvoiceFlow',
    subtitle: 'SaaS-Style GST Billing, Stripe Checkout & AI Invoicing System',
    year: '2026',
    category: 'Full-Stack',
    description: 'A SaaS-style invoicing and billing platform where freelancers and small businesses manage clients, create GST-ready invoices (CGST+SGST vs IGST), collect Stripe payments via public links, automate recurring bills, and draft invoices with AI.',
    longDescription: 'Engineered a full-stack billing platform backed by PostgreSQL (Neon) and Prisma ORM with strict integer paise arithmetic to eliminate floating-point drift. Supports transactional sequential numbering (INV-2026-0001), automatic India GST splitting, a centralized invoice status state machine that freezes numbers upon sending, PDFKit export with Nodemailer delivery, unguessable public payable links powered by Stripe Checkout and idempotent webhooks, node-cron jobs for recurring invoices and overdue reminders, and natural-language AI drafting via OpenRouter.',
    highlights: [
      'Built an India GST-aware calculation engine using integer paise arithmetic (auto-splitting CGST+SGST for intra-state vs IGST for inter-state) and transactional sequential invoice numbering.',
      'Implemented a centralized invoice status machine (DRAFT, SENT, PARTIALLY_PAID, PAID, OVERDUE, VOID) with PDFKit generation, email delivery, and unguessable public payable links.',
      'Integrated Stripe Checkout with idempotent webhook processing (StripeEvent table), manual payment recording, and dynamic Recharts revenue analytics.',
      'Automated recurring invoices (weekly/monthly/quarterly/yearly) and overdue reminders using node-cron jobs, plus AI natural-language invoice and reminder drafting via OpenRouter API.',
      'Hardened with JWT access/refresh tokens (httpOnly cookie), bcrypt, Zod validation, strict per-user scoping, Vitest + Supertest tests, Docker, and GitHub Actions CI.'
    ],
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Recharts', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM', 'Stripe API', 'PDFKit', 'Nodemailer', 'node-cron', 'OpenRouter API', 'Docker'],
    githubUrl: 'https://github.com/bhavneetkapasiya23-web/Invoice-Flow-',
    liveDemoUrl: 'https://invoiceflow-1.vercel.app/',
    status: 'Completed',
    featured: true,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    iconName: 'Code',
    description: 'Core languages for systems, frontend, scripts, and algorithms',
    skills: [
      { name: 'JavaScript (ES6+)', level: 'Advanced', tags: ['Async/Await', 'DOM', 'Modules'] },
      { name: 'TypeScript', level: 'Proficient', tags: ['Generics', 'Type Safety', 'Interfaces'] },
      { name: 'Python', level: 'Proficient', tags: ['AI Scripting', 'Backend', 'Data Processing'] },
      { name: 'Java', level: 'Proficient', tags: ['OOP', 'Data Structures', 'Backend'] },
      { name: 'SQL', level: 'Proficient', tags: ['Queries', 'Joins', 'Schema Design'] },
    ],
  },
  {
    category: 'Frontend Development',
    iconName: 'Layout',
    description: 'Modern, responsive, and performant user interface engineering',
    skills: [
      { name: 'React.js', level: 'Advanced', tags: ['Hooks', 'Context', 'State Management'] },
      { name: 'Tailwind CSS', level: 'Advanced', tags: ['Modern UI', 'Responsive', 'Animations'] },
      { name: 'HTML5 & CSS3', level: 'Advanced', tags: ['Semantic HTML', 'Flexbox', 'Grid'] },
      { name: 'Recharts & D3', level: 'Proficient', tags: ['Data Viz', 'Live Charts', 'Graphs'] },
      { name: 'Motion / Framer', level: 'Proficient', tags: ['Transitions', 'Interactive UI'] },
    ],
  },
  {
    category: 'Backend & APIs',
    iconName: 'Server',
    description: 'Robust server architectures, authentication, and protocols',
    skills: [
      { name: 'Node.js', level: 'Advanced', tags: ['Event Loop', 'Express', 'Async I/O'] },
      { name: 'Express.js', level: 'Advanced', tags: ['Middleware', 'Routing', 'REST'] },
      { name: 'REST API Design', level: 'Advanced', tags: ['CRUD', 'Status Codes', 'Docs'] },
      { name: 'JWT Authentication', level: 'Proficient', tags: ['Tokens', 'Security', 'Protected Routes'] },
      { name: 'WebSockets', level: 'Proficient', tags: ['Real-Time', 'Bi-directional', 'Streams'] },
    ],
  },
  {
    category: 'Databases & ORM',
    iconName: 'Database',
    description: 'Cloud databases, data modeling, migrations, and queries',
    skills: [
      { name: 'PostgreSQL', level: 'Proficient', tags: ['Relational', 'ACID', 'Indexing'] },
      { name: 'Neon PostgreSQL', level: 'Proficient', tags: ['Serverless DB', 'Cloud Hosting'] },
      { name: 'Prisma ORM', level: 'Proficient', tags: ['Migrations', 'Type-Safe Queries', 'Schema'] },
    ],
  },
  {
    category: 'AI & Machine Learning',
    iconName: 'Brain',
    description: 'Generative AI, prompt workflows, and LLM integrations',
    skills: [
      { name: 'Artificial Intelligence', level: 'Specialization', tags: ['B.Tech AI Core', 'ML Concepts'] },
      { name: 'Prompt Engineering', level: 'Advanced', tags: ['System Prompts', 'Structured Output'] },
      { name: 'LLM API Integration', level: 'Advanced', tags: ['OpenRouter API', 'Gemini API', 'Streaming'] },
      { name: 'OpenRouter API', level: 'Proficient', tags: ['Multi-Model Routing', 'Tokens'] },
    ],
  },
  {
    category: 'Tools & DevOps',
    iconName: 'Terminal',
    description: 'Developer tooling, version control, and deployment pipelines',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced', tags: ['Branches', 'PRs', 'Version Control'] },
      { name: 'Vercel Deployment', level: 'Proficient', tags: ['Serverless', 'CI/CD', 'Production'] },
      { name: 'Postman', level: 'Proficient', tags: ['API Testing', 'Collections'] },
      { name: 'Stripe API', level: 'Proficient', tags: ['Webhooks', 'Checkout', 'Credits'] },
      { name: 'VS Code', level: 'Advanced', tags: ['Tooling', 'Debugging', 'Extensions'] },
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    degree: 'Bachelor of Technology - Computer Science and Engineering (Artificial Intelligence)',
    institution: 'Meerut Institute of Engineering and Technology (MIET)',
    location: 'Meerut, Uttar Pradesh',
    period: '2023 – Present (Pursuing)',
    status: 'In Progress',
    details: [
      'Specialized curriculum in Artificial Intelligence, Deep Learning, Data Structures & Algorithms, and Distributed Systems.',
      'Active developer building AI-integrated applications and full-stack software products.',
    ],
  },
  {
    degree: 'Senior Secondary (Class XII) — CBSE',
    institution: 'Vardhman Academy',
    location: 'Meerut, Uttar Pradesh',
    period: '2022 – 2023',
    details: [
      'Focus in Physics, Chemistry, Mathematics, and Computer Science.',
    ],
  },
  {
    degree: 'Secondary (Class X) — CBSE',
    institution: 'Vardhman Academy',
    location: 'Meerut, Uttar Pradesh',
    period: '2020 – 2021',
    details: [
      'Strong academic foundation in Mathematics and Science.',
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'JavaScript Fundamentals',
    issuer: 'GreatStack',
    description: 'Comprehensive mastery of modern JavaScript ES6+, asynchronous programming, closures, promises, and DOM manipulation.',
  },
  {
    title: 'React Hooks Course',
    issuer: 'GreatStack',
    description: 'In-depth exploration of useState, useEffect, useMemo, useCallback, useRef, custom hooks, and state management architectural patterns.',
  },
];

export const coreStrengths: CoreStrength[] = [
  {
    title: 'Problem Solving',
    description: 'Strong foundation in Data Structures, Algorithms, and clean code optimization.',
    iconName: 'Zap',
  },
  {
    title: 'Full-Stack Integration',
    description: 'Connecting frontend React experiences with robust Node/Express backends and PostgreSQL databases.',
    iconName: 'Layers',
  },
  {
    title: 'AI & LLM Integration',
    description: 'Building practical prompt pipelines, token management, and AI-enabled product workflows.',
    iconName: 'Brain',
  },
  {
    title: 'Analytical Thinking',
    description: 'Breaking complex architectural problems down into clean, maintainable micro-modules.',
    iconName: 'Cpu',
  },
  {
    title: 'Teamwork & Communication',
    description: 'Collaborative development with clear documentation, Git workflows, and active communication.',
    iconName: 'Users',
  },
  {
    title: 'Adaptability & Fast Learner',
    description: 'Rapidly learning modern tools, frameworks, and staying on the cutting-edge of tech.',
    iconName: 'Rocket',
  },
];

export const quickFAQ = [
  {
    question: "What are Bhavneet's primary technical skills?",
    answer: "Bhavneet specializes in React.js, TypeScript, Node.js, Express.js, PostgreSQL (Prisma ORM on Neon), Tailwind CSS, WebSockets, and LLM API integrations (OpenRouter, Gemini)."
  },
  {
    question: "What projects has Bhavneet built?",
    answer: "His highlighted projects include InvoiceFlow (GST-ready SaaS invoicing & billing with Stripe webhooks, cron automation & AI drafting), the AI Website Builder (full-stack prompt-to-site generator with Stripe payments & PostgreSQL), the Real-Time Stock Dashboard (WebSocket-driven live market visualizer with Recharts), and the AI-Powered Observability Platform (GleanInsights cloud telemetry & anomaly detection)."
  },
  {
    question: "What is his educational background?",
    answer: "Bhavneet is currently pursuing a Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence) at Meerut Institute of Engineering and Technology (MIET), Meerut (2023–Pursuing)."
  },
  {
    question: "What internship experience does Bhavneet have?",
    answer: "Bhavneet completed a 3-month paid remote Web Developer Internship at Kaalstrike Armament Private Limited (25 June 2026 – 24 September 2026), building responsive HTML/CSS/JS interfaces, reusable UI components, backend API integrations, and cross-browser fixes."
  },
  {
    question: "Is Bhavneet open to internships or job opportunities?",
    answer: "Yes! Bhavneet is actively seeking Software Engineer, Full-Stack Developer, or AI-focused internship and entry-level positions. You can reach him at bhavneetkapasiya23@gmail.com or +91 7417634695."
  }
];
