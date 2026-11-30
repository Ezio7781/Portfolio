export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  client: string;
  category: 'all' | 'web' | 'growth' | 'brand' | 'data';
  categoryLabel: string;
  year: string;
  description: string;
  need: string;
  built: string;
  stack: string[];
  outcome: string;
  metrics: string[];
  image?: string;
  imageAlt?: string;
  url?: string;
  github?: string;
  linkLabel?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  badge?: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: { name: string; level?: string }[];
}

export interface Certification {
  name: string;
  issuer: string;
  focus: string;
}

export const certifications: Certification[] = [
  {
    name: 'AI-first Software Engineering',
    issuer: 'Industry Certification',
    focus: 'AI-assisted development, LLM integration, and modern software architectures',
  },
  {
    name: 'Introduction to OpenAI ChatGPT Models',
    issuer: 'Specialized Track',
    focus: 'Prompt engineering, model capabilities, and generative AI application workflows',
  },
];

export const projects: Project[] = [
  {
    id: 'project-education-websites',
    number: '01',
    title: 'Education Websites & CRM Funnels',
    tagline: 'Built and launched three web platforms (Skyrise Education, Drona Learn & Avanti Learn) with automated TeleCRM pipelines',
    client: 'Skyrise Education',
    category: 'web',
    categoryLabel: 'Web Platforms & CRM',
    year: '2026',
    description: 'Engineered, deployed, and currently maintain the digital web presence for Skyrise Education, Drona Learn, and Avanti Learn. Integrated real-time lead capture from website enquiries, Meta Ads, and WhatsApp directly into TeleCRM for instantaneous counselor routing.',
    need: 'Deploy high-converting, trustworthy educational portals across three separate brands while eliminating lead drop-off and manual entry for admissions counselors.',
    built: 'Built three responsive websites using modern frontend stacks and AngularJS-based interactive pages, custom consultation forms, and automated TeleCRM webhook integrations.',
    stack: ['React.js', 'AngularJS', 'JavaScript', 'HTML/CSS', 'TeleCRM', 'Meta Ads', 'Hostinger', 'Vercel'],
    outcome: 'Three live educational platforms routing inquiries across Meta Ads, web forms, and WhatsApp seamlessly into TeleCRM.',
    metrics: ['3 Live Brand Portals', 'Automated TeleCRM Routing', 'Omnichannel Ingestion'],
    url: 'https://skyriseeducation.com/',
    linkLabel: 'skyriseeducation.com',
  },
  {
    id: 'project-sales-dashboard',
    number: '02',
    title: 'Sales Performance & Admissions Dashboard',
    tagline: 'Internal analytics system tracking counselor performance, activity velocity, and admission milestones',
    client: 'Skyrise Education',
    category: 'data',
    categoryLabel: 'Data & Internal Tools',
    year: '2026',
    description: 'Developed and maintain an internal performance reporting workflow for executive and sales leadership. Aggregates multi-source business data to provide real-time visibility into counselor call volumes, lead stages, and enrollment conversions.',
    need: 'Management needed unified visibility over admissions activity and lead progression across thousands of student records without relying on messy manual spreadsheets.',
    built: 'Data management workflows, performance tracking dashboards, lead attribution models, and automated weekly pipeline summaries.',
    stack: ['Python', 'Node.js', 'MongoDB', 'Redis', 'Data Analytics', 'Excel Automation'],
    outcome: 'Empowered admissions leadership with real-time operational clarity on team throughput and high-converting channels.',
    metrics: ['Real-Time Admissions Tracking', 'Multi-Source Data Aggregation', 'Counselor Velocity Metrics'],
  },
  {
    id: 'project-resume-parser',
    number: '03',
    title: 'AI-Assisted Resume Parsing Agent',
    tagline: 'Intelligent candidate extraction application transforming bulk CVs into structured, searchable records',
    client: 'Personal / Technical Project',
    category: 'data',
    categoryLabel: 'AI & Automation',
    year: '2025 – 2026',
    description: 'Architected a full-stack applicant data extraction workflow. Parses unstructured resumes (DOCX, PDF, RTF, TXT), accurately identifies candidate contact info, technical skills, and work history, and enables instant search and structured Excel export.',
    need: 'Solve the repetitive, time-draining bottleneck recruiters face when parsing and re-entering candidate data from varied resume formats.',
    built: 'Built with Python/Flask backend and React frontend with Mammoth.js text extraction, custom regex parsing engines, and zero-latency client-side search and XLSX generation.',
    stack: ['Python/Flask', 'React.js', 'JavaScript', 'Mammoth.js', 'XLSX', 'Tailwind CSS'],
    outcome: 'Accelerates candidate screening by over 80%, giving recruiters structured, searchable databases from unstructured CVs.',
    metrics: ['Multi-Format Ingestion', 'One-Click Excel Export', 'Client-Side Fast Filter'],
  },
  {
    id: 'project-skyrise-brand',
    number: '04',
    title: 'Skyrise Corporate Brand & Visual Architecture',
    tagline: 'Official company logo redesign, complete brand guideline system, and marketing collateral',
    client: 'Skyrise Education',
    category: 'brand',
    categoryLabel: 'Brand & Creative Design',
    year: '2026',
    description: 'Spearheaded the company-wide visual rebranding initiative. Designed the official Skyrise Education logo, created brand design standards, marketing campaign creatives for Meta Ads, promotional videos, and social media assets.',
    need: 'Establish a cohesive, modern visual identity that commands credibility across students, institutional partners, and digital advertising channels.',
    built: 'Designed the official vector logo, complete brand guideline documentation, social media templates, video promo assets, and corporate print materials.',
    stack: ['Adobe Illustrator', 'Adobe Photoshop', 'Premiere Pro', 'Figma', 'Canva'],
    outcome: 'Established a unified, premium visual language deployed across all digital ad campaigns, corporate events, and live websites.',
    metrics: ['Official Corporate Logo', 'Full Meta Ads Creative Suite', 'Video Promo Editing'],
    image: '/project-assets/skyrise-logo.svg',
    imageAlt: 'Skyrise Education official logo',
  },
  {
    id: 'project-hr-tracker',
    number: '05',
    title: 'HR Tracker & Operational Management App',
    tagline: 'Employee information tracking concept built with AngularJS and Redis caching',
    client: 'Personal / Technical Project',
    category: 'web',
    categoryLabel: 'Web & Systems',
    year: '2025',
    description: 'Engineered an employee lifecycle management application concept focusing on employee record management, operational status monitoring, and low-latency data access.',
    need: 'Create a lightweight, rapid internal tool to manage staff information, role permissions, and operational status updates.',
    built: 'Built with AngularJS and Redis for ultra-responsive caching, supporting CRUD operations on employee data and department tracking.',
    stack: ['AngularJS', 'JavaScript', 'Redis', 'HTML5/CSS3', 'Node.js'],
    outcome: 'Demonstrated high-speed employee record management with sub-millisecond cached responses via Redis.',
    metrics: ['Redis Cached Queries', 'AngularJS State Management', 'Rapid Employee Lookup'],
  },
  {
    id: 'project-farm-fresh',
    number: '06',
    title: 'Café Farm Fresh Goa Launch & Growth Operations',
    tagline: 'Spearheaded café launch in Goa — delivered branding, menu engineering, and cost-control operations',
    client: 'Café Farm Fresh (Goa)',
    category: 'growth',
    categoryLabel: 'Growth & Operations',
    year: '2023',
    description: 'Served as Growth Manager on a 6-month contract spearheading the launch of Café Farm Fresh in Goa. Handled operational setup, marketing campaigns, customer engagement initiatives, and cost-control systems.',
    need: 'Establish a successful physical café launch in a competitive market while controlling raw material costs and driving footfall.',
    built: 'Full brand identity and menu design, customer-retention promotions, supplier tracking sheets, and operational cost management workflows.',
    stack: ['Growth Operations', 'Brand Design', 'Menu Engineering', 'Cost Control', 'Customer Retention'],
    outcome: 'Contributed to a reported 60% improvement in profitability through tight operational cost controls and creative marketing initiatives.',
    metrics: ['Reported 60% Profitability Gain', 'Full Brand & Menu Launch', 'Customer Retention Systems'],
  },
  {
    id: 'project-ignite-festival',
    number: '07',
    title: 'Ignite Film Festival Branding & Photography',
    tagline: 'Event visual storytelling, promotional print materials, and live event photography',
    client: 'Ignite Film Festival',
    category: 'brand',
    categoryLabel: 'Creative & Media',
    year: '2023',
    description: 'Delivered creative promotional collateral and high-resolution event photography for the Ignite Film Festival, capturing filmmakers and visual brand narratives.',
    need: 'Provide professional visual coverage and high-impact promotional materials to drive festival attendance and press visibility.',
    built: 'Festival poster creatives, social media countdown banners, on-ground event photography, and post-production photo retouching.',
    stack: ['Photography', 'Visual Storytelling', 'Adobe Photoshop', 'Lightroom', 'Event Branding'],
    outcome: 'Delivered a memorable photo documentary archive and eye-catching print/social promotional graphics for the festival.',
    metrics: ['On-Ground Event Coverage', 'Full Promotional Graphics', 'High-Res Photo Storytelling'],
  },
];

export const experiences: Experience[] = [
  {
    id: 'exp-skyrise',
    role: 'Growth Engineer',
    company: 'Skyrise Education',
    period: '2026 – Present',
    location: 'Bengaluru, India',
    badge: 'Current Role',
    description: 'Leading growth initiatives, web engineering, lead workflows, and brand systems for an education business in Bengaluru.',
    highlights: [
      'Support growth and marketing initiatives, coordinating digital campaigns, lead-generation channels, and sales-facing processes.',
      'Work across multi-channel lead sources (Meta Ads, website enquiries, WhatsApp, and recruitment platforms), managing routing and follow-up workflows through TeleCRM.',
      'Built the Skyrise Education, Drona Learn, and Avanti Learn websites; continue to handle UX improvements and marketing updates including AngularJS pages.',
      'Manage business data end-to-end: downloading, organizing, and maintaining records used across sales, marketing, and operations.',
      'Develop and maintain internal sales-performance reporting and dashboard workflows to improve visibility into counselor activity, lead progress, and admissions.',
      'Create marketing and communication assets, including the Skyrise Education logo, translating business goals into practical creative and technical deliverables.',
    ],
    tags: ['Growth Engineering', 'Meta Ads', 'TeleCRM', 'React.js', 'AngularJS', 'Python', 'Logo Design'],
  },
  {
    id: 'exp-farm-fresh',
    role: 'Growth Manager',
    company: 'Café Farm Fresh',
    period: '2023 (6-Month Contract)',
    location: 'Goa, India',
    description: 'Spearheaded the successful launch of Café Farm Fresh in Goa, bridging creative brand direction with commercial operations.',
    highlights: [
      'Spearheaded the café launch in Goa, directing operations, customer-facing marketing, and operational cost-control activities.',
      'Executed customer-engagement and promotional initiatives to strengthen brand visibility, foot traffic, and encourage repeat visits.',
      'Contributed to a reported 60% improvement in profitability through disciplined operational management and targeted marketing initiatives.',
    ],
    tags: ['Growth Management', 'Café Launch', 'Brand Strategy', 'Cost Control', 'Customer Retention'],
  },
  {
    id: 'exp-ignite',
    role: 'Graphic Designer & Photographer',
    company: 'Ignite Film Festival',
    period: '2023',
    location: 'India',
    description: 'Designed promotional materials and captured event photography, supporting event branding and visual storytelling.',
    highlights: [
      'Created promotional print assets, digital banners, and social collateral aligned with festival themes.',
      'Executed live event photography documenting screenings, guest panels, and award ceremonies.',
    ],
    tags: ['Event Branding', 'Photography', 'Visual Storytelling', 'Graphic Design'],
  },
  {
    id: 'exp-axis',
    role: 'Graphic Designer',
    company: 'Axis Design & Build',
    period: '2021 (6 Months)',
    location: 'India',
    description: 'Delivered commercial graphic design, branding materials, and marketing assets tailored to client requirements.',
    highlights: [
      'Created visual communication and design materials based on client project briefs under strict deadlines.',
      'Maintained brand consistency across digital presentations, marketing collateral, and commercial layouts.',
    ],
    tags: ['Graphic Design', 'Visual Communication', 'Client Collaboration', 'Branding'],
  },
  {
    id: 'exp-broadway',
    role: 'Sales Manager',
    company: 'Broadway Books Centre',
    period: '2018 – 2021',
    location: 'India',
    description: 'Managed retail sales activities and customer relationships, building a solid foundation in customer relations and business development.',
    highlights: [
      'Managed direct in-store sales operations and handled customer interactions to maximize sales performance.',
      'Developed foundational expertise in customer relationship building, sales management, and business operations.',
    ],
    tags: ['Sales Operations', 'Customer Relations', 'Business Development', 'Inventory'],
  },
];

export const education = {
  degree: 'Bachelor of Computer Applications (BCA)',
  institution: 'IFIM College, Bengaluru',
  period: '2023 – 2026',
  focus: [
    'Software Engineering & Web Architecture',
    'Data Structures & Algorithms',
    'Database Systems (MongoDB / SQL)',
    'AI-First Development Methodologies',
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    title: 'Growth & Marketing',
    subtitle: 'Driving qualified acquisition, lead conversion pipelines, and operational alignment',
    skills: [
      { name: 'Lead Generation' },
      { name: 'Meta Ads' },
      { name: 'Campaign Creatives' },
      { name: 'CRM Workflows (TeleCRM)' },
      { name: 'Marketing Coordination' },
      { name: 'Sales Operations' },
      { name: 'Data Management' },
    ],
  },
  {
    title: 'Development & Engineering',
    subtitle: 'Full-stack web, script automation, and low-latency data systems',
    skills: [
      { name: 'React.js' },
      { name: 'JavaScript (ES6+)' },
      { name: 'Python (Flask)' },
      { name: 'Node.js' },
      { name: 'AngularJS' },
      { name: 'MongoDB' },
      { name: 'Redis' },
      { name: 'HTML5 & CSS3' },
    ],
  },
  {
    title: 'Design & Visual Content',
    subtitle: 'Human-centered aesthetics, brand architecture, and rich media production',
    skills: [
      { name: 'Graphic Design' },
      { name: 'Social Media Design' },
      { name: 'UI/UX Fundamentals' },
      { name: 'Video Editing (Premiere Pro)' },
      { name: 'Photography' },
      { name: 'Visual Storytelling' },
      { name: 'Logo Design Systems' },
    ],
  },
  {
    title: 'Tools & Platforms',
    subtitle: 'Production tooling for design, deployment, hosting, and tracking',
    skills: [
      { name: 'Figma' },
      { name: 'Adobe Illustrator' },
      { name: 'Canva' },
      { name: 'TeleCRM' },
      { name: 'Git & GitHub' },
      { name: 'Vercel' },
      { name: 'Hostinger' },
      { name: 'Redis' },
    ],
  },
];

export const personalPrinciples = [
  {
    number: '01',
    title: 'Creative Execution Meets Technical Logic',
    description: 'True growth happens when creative messaging and technical pipelines work in sync. I design the ad creatives, build the web landing pages, and wire the CRM automation — ensuring zero lost signal across the entire funnel.',
  },
  {
    number: '02',
    title: 'Business-Focused Engineering',
    description: 'Every line of code and dashboard chart should serve a clear business outcome — whether reducing admissions inquiry response time to under 60 seconds, or boosting café profitability by 60%.',
  },
  {
    number: '03',
    title: '8+ Years of Multidisciplinary Perspective',
    description: 'Having worked hands-on across retail sales, commercial graphic design, event media, and modern full-stack development, I solve problems with a holistic view of customers, teams, and technology.',
  },
];
