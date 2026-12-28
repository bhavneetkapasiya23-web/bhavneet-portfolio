export interface ExperienceDocument {
  label: string;
  url: string;
  issuedDate: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  duration: string;
  arrangement: string;
  employmentType: string;
  cin: string;
  summary: string;
  responsibilities: string[];
  techUsed: string[];
  documents: ExperienceDocument[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  status: string;
  description: string;
  longDescription: string;
  highlights: string[];
  techStack: string[];
  sourceUrl?: string;
  liveDemoUrl?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status?: string;
  details: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  description: string;
}

export interface AboutMetaItem {
  label: string;
  value: string;
  subvalue?: string;
  hasStatusDot?: boolean;
}

export const profile = {
  name: 'Bhavneet',
  fullName: 'Bhavneet Kapasiya',
  initials: 'BK',
  role: 'Full-Stack Developer',
  roleLabel: 'SOFTWARE ENGINEER · FULL-STACK DEVELOPER',
  heroBackgroundWord: 'FULLSTACK',
  tagline: 'Building production-grade full-stack apps and AI-integrated systems.',
  heroSkills: ['TypeScript & React', 'Node.js & PostgreSQL', 'LLM APIs'],
  profileImage: '/profile-cutout.png',
  profileAlt: 'Portrait of Bhavneet Kapasiya',
  resumeUrl: '/assets/aistudio/Bhavneet_Resume_Updated_1fcb2ea4.pdf',
  email: 'bhavneetkapasiya23@gmail.com',
  phone: '+91 7417634695',
  location: 'Meerut, Uttar Pradesh, India',
  githubUrl: 'https://github.com/bhavneetkapasiya23-web',
  githubLabel: 'github.com/bhavneetkapasiya23-web',
  linkedinUrl: 'https://www.linkedin.com/in/bhavneetkapasiya',
  linkedinLabel: 'linkedin.com/in/bhavneetkapasiya',
  status: 'Available for internships & entry-level roles',
};

export const about = {
  label: 'ABOUT',
  headline: 'Building thoughtful software from database to interface.',
  paragraphs: [
    'AI-specialised Computer Science undergraduate building production-grade full-stack applications with TypeScript, React, Node.js, PostgreSQL, and LLM APIs. Experienced in fault-tolerant backends, payment integrations, and automated CI/CD testing.',
    'I enjoy working across the entire stack—from transactional database modeling with PostgreSQL and Prisma, state machines, idempotent Stripe webhooks, and real-time WebSocket streams, to clean, accessible React and TypeScript interfaces.',
  ],
  meta: [
    {
      label: 'LOCATION',
      value: 'Meerut, Uttar Pradesh, India',
    },
    {
      label: 'EDUCATION',
      value: 'B.Tech, Computer Science & Engineering (AI)',
      subvalue: 'MIET, Meerut, Uttar Pradesh · 2023 – 2027',
    },
    {
      label: 'FOCUS',
      value: 'Full-Stack Engineering & AI-Integrated Web Apps',
    },
    {
      label: 'STATUS',
      value: 'Available for internships & entry-level roles',
      hasStatusDot: true,
    },
  ] as AboutMetaItem[],
};

export const experience: ExperienceItem[] = [
  {
    id: 'kaalstrike-web-dev-intern',
    role: 'Web Developer Intern',
    company: 'Kaalstrike Armament Private Limited',
    companyUrl: 'https://www.kaalstrikearmament.com',
    period: 'Jun 2026 – Sep 2026',
    duration: '3 Months',
    arrangement: 'Remote',
    employmentType: 'Paid Internship',
    cin: 'U71200UP2026PTC240757',
    summary:
      'Completed a 3-month remote paid Web Developer Internship building responsive interfaces, reusable UI components, and REST API integrations across core product pages.',
    responsibilities: [
      'Built responsive interfaces across 6+ core product pages, achieving 95+ Lighthouse accessibility and performance scores.',
      'Created 15+ reusable UI components, cutting new page assembly time by 30%.',
      'Integrated views with backend REST APIs for dynamic catalog data; resolved 25+ cross-browser and responsive defects.',
    ],
    techUsed: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Git'],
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

export const education: EducationItem[] = [
  {
    degree: 'B.Tech, Computer Science & Engineering (AI)',
    institution: 'MIET, Meerut, Uttar Pradesh',
    location: 'Meerut, Uttar Pradesh',
    period: '2023 – 2027',
    status: 'Pursuing',
    details: ['Relevant Coursework: Data Structures, Algorithms, OOP, DBMS.'],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'JavaScript Fundamentals',
    issuer: 'GreatStack',
    description:
      'Modern JavaScript ES6+, asynchronous programming, closures, promises, and DOM manipulation.',
  },
  {
    title: 'React Hooks Course',
    issuer: 'GreatStack',
    description:
      'In-depth study of useState, useEffect, useMemo, useCallback, useRef, custom hooks, and state management patterns.',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'crowdfund',
    index: '01',
    title: 'CrowdFund',
    subtitle: 'Crowdfunding Platform',
    year: '2026',
    category: 'FULL-STACK & REAL-TIME',
    status: 'Completed',
    description:
      'A 3-role crowdfunding platform (creator, backer, admin) with a 6-state campaign lifecycle state machine, Stripe webhooks, real-time Socket.IO funding, and LLM drafting.',
    longDescription:
      'Engineered a fault-tolerant crowdfunding platform with a strict 6-state campaign lifecycle enforced by a central state machine. Features signature-verified, idempotent Stripe webhooks with automated deadline refunds, real-time funding updates via Socket.IO, LLM-based campaign drafting and spam screening, and automated Vitest/Supertest CI pipelines.',
    highlights: [
      'Built a 3-role platform (creator, backer, admin) with a 6-state campaign lifecycle enforced by a central state machine.',
      'Designed 20+ REST endpoints and 5 Prisma models with signature-verified, idempotent Stripe webhooks and automated deadline refunds.',
      'Added real-time funding via Socket.IO, JWT auth, Zod validation, and LLM-based campaign drafting and spam screening.',
      '45 automated tests (Vitest, Supertest) in GitHub Actions CI; 50 concurrent pledges at <300ms median with zero duplicate payments.',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Stripe', 'Socket.IO', 'JWT', 'Zod', 'Vitest', 'Supertest', 'GitHub Actions'],
  },
  {
    id: 'glean-insights',
    index: '02',
    title: 'Glean Insights: Group FYP',
    subtitle: 'Microservices Observability Platform',
    year: '2026',
    category: 'AI & OBSERVABILITY',
    status: 'Completed',
    description:
      'An AI-assisted observability dashboard monitoring logs, metrics, and health across 8+ simulated microservices with sub-500ms telemetry polling.',
    longDescription:
      'Architected a microservices observability platform that monitors distributed logs, metrics, and service health in real time. Combines a modular React/TypeScript UI with severity filtering and time-series charts alongside LLM-powered root-cause analysis via OpenRouter to summarise stack traces and flag anomalous error spikes.',
    highlights: [
      'Architected an AI-assisted observability dashboard monitoring logs, metrics, and health across 8+ simulated microservices with sub-500ms telemetry polling.',
      'Built a modular React/TypeScript UI with severity filtering and time-series charts, reducing manual log triage by 40%.',
      'Integrated LLM root-cause analysis via OpenRouter to summarise stack traces and detect anomalous error spikes.',
    ],
    techStack: ['React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'OpenRouter API'],
    sourceUrl: 'https://github.com/bhavneetkapasiya23-web/Glean-Insights',
    liveDemoUrl: 'https://gleaninsights.vercel.app',
  },
  {
    id: 'invoiceflow',
    index: '03',
    title: 'InvoiceFlow',
    subtitle: 'Invoice and Billing System',
    year: '2026',
    category: 'FULL-STACK & BILLING SAAS',
    status: 'Completed',
    description:
      'A GST-compliant invoicing platform with CGST+SGST / IGST splits, recurring billing, overdue reminders, Stripe webhooks, and a live revenue dashboard.',
    longDescription:
      'Engineered a full-stack GST-compliant billing platform with 30+ REST endpoints and 7 relational Prisma models. Uses transactional sequential numbering and integer-paise arithmetic to prevent rounding drift, idempotent Stripe webhooks, PDFKit generation, Nodemailer delivery, and OpenRouter AI drafting—verified by 60 unit tests with 85% service coverage.',
    highlights: [
      'Built a GST-compliant invoicing platform with CGST+SGST / IGST splits, recurring billing, overdue reminders, and a live revenue dashboard.',
      'Designed 30+ REST endpoints and 7 models with transactional sequential numbering and integer-paise arithmetic to avoid rounding errors.',
      'Integrated Stripe idempotent webhooks, PDFKit, Nodemailer, and OpenRouter drafting; 60 unit tests (85% service coverage), zero duplicate numbers under 50 concurrent requests.',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Stripe', 'PDFKit', 'Nodemailer', 'OpenRouter API', 'Vitest'],
    sourceUrl: 'https://github.com/bhavneetkapasiya23-web/Invoice-Flow-',
    liveDemoUrl: 'https://invoiceflow-1.vercel.app/',
  },
  {
    id: 'ai-website-builder',
    index: '04',
    title: 'AI Website Builder',
    subtitle: 'Prompt-to-Website Generation Platform',
    year: '2025',
    category: 'FULL-STACK & AI',
    status: 'Completed',
    description:
      'Converts natural-language prompts into deployable multi-section web pages via OpenRouter in under 12 seconds with Stripe Checkout credits.',
    longDescription:
      'Engineered an end-to-end AI website generation platform converting natural-language prompts into multi-section deployable web pages via OpenRouter. Includes JWT authentication and a credit-based billing workflow powered by Stripe Checkout and idempotent webhooks with 100% balance accuracy.',
    highlights: [
      'Converted natural-language prompts into deployable multi-section web pages via OpenRouter in under 12 seconds.',
      'Built a credit-based workflow with Stripe Checkout and idempotent webhooks (100% balance accuracy); JWT auth, deployed on Vercel.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'OpenRouter API', 'Stripe', 'JWT', 'Vercel'],
    sourceUrl: 'https://github.com/bhavneetkapasiya23-web/ai-site-builder',
    liveDemoUrl: 'https://ai-site-builder-2tq6.vercel.app/',
  },
  {
    id: 'real-time-stock-dashboard',
    index: '05',
    title: 'Real-Time Stock Dashboard',
    subtitle: 'Live Financial Market Visualizer',
    year: '2025',
    category: 'REAL-TIME SYSTEMS',
    status: 'Completed',
    description:
      'Streams live WebSocket ticker updates for 20+ equities with interactive Recharts price history at a smooth 60fps under 100ms data ticks.',
    longDescription:
      'Created a real-time stock analytics dashboard streaming live WebSocket ticker data for 20+ equities. Uses optimised React state batching and memoisation to handle 100ms data ticks smoothly at 60fps with interactive Recharts price history visualisations.',
    highlights: [
      'Streamed live WebSocket ticker updates for 20+ equities with interactive Recharts price history.',
      'Optimised state batching and memoisation to handle 100ms data ticks at a smooth 60fps.',
    ],
    techStack: ['React.js', 'TypeScript', 'Recharts', 'WebSockets'],
    sourceUrl: 'https://github.com/bhavneetkapasiya23-web/live-stock-dashboard',
    liveDemoUrl: 'https://live-stock-dashboard-tau.vercel.app/',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    description: 'Core programming languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Java', 'SQL'],
  },
  {
    category: 'Frontend',
    description: 'Modern, responsive, and accessible UI engineering',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML5/CSS3', 'Recharts', 'Zod'],
  },
  {
    category: 'Backend',
    description: 'Fault-tolerant APIs, real-time sockets, and distributed architecture',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'WebSockets (Socket.IO)', 'State Machines', 'Microservices'],
  },
  {
    category: 'Data & AI',
    description: 'Databases, caching, and LLM API integration',
    items: ['PostgreSQL', 'MongoDB', 'Prisma ORM', 'Redis', 'LLM API Integration (OpenRouter)', 'Prompt Engineering'],
  },
  {
    category: 'Tools',
    description: 'Testing, CI/CD, containers, payments, and deployment',
    items: ['Vitest', 'Supertest', 'GitHub Actions', 'Docker', 'Git', 'Vercel', 'Stripe API', 'Postman'],
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
];
