export interface ProjectArchitectureLayer {
  layer: string;
  tech: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  contextLabel: string;
  contextType: 'professional' | 'fullstack' | 'personal';
  summary: string;
  overview: string;
  capabilities: string[];
  stack: string[];
  architecture: ProjectArchitectureLayer[];
  engineeringTakeaways: string[];
  confidentialityNote?: string;
  repoName?: string;
  repoUrl?: string;
  liveUrl?: string;
  isCurrentSite?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  projectTitle: string;
  summary: string;
  contributions: string[];
  technologies: string[];
  outcome: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  proficiencyLabel: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  location: string;
  status: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  description: string;
  category: 'Scholarship' | 'International' | 'Engineering' | 'Community';
}

/**
 * Centralized portfolio configuration.
 * Update placeholder links (email, GitHub, LinkedIn, CV PDF, and repository URLs)
 * before publishing.
 */
export const portfolioData = {
  identity: {
    name: 'Antony Wangai',
    fullName: 'Antony Mburu Wangai',
    initials: 'AW',
    role: 'Software Engineer | Full-Stack Developer',
    specialization: 'C# · .NET · ASP.NET Core · React & TypeScript',
    location: 'Nairobi, Kenya',
    availability: 'Open to international opportunities (Kenya, France & remote)',
    photoUrl: `${import.meta.env.BASE_URL}antony-wangai.jpg`,
    languages: [
      { name: 'English', level: 'Native-level proficiency' },
      { name: 'Swahili', level: 'Native proficiency' },
      { name: 'French', level: 'B1, progressing towards B2' },
    ],
    headline: 'Building software that solves real-world problems.',
    intro:
      "I'm Antony Wangai, a Software Engineer specializing in C#/.NET and full-stack application development. With international engineering experience in France and hands-on experience building enterprise and fintech applications, I enjoy turning complex requirements into practical, reliable software solutions.",
    quickFacts: [
      { label: 'Core Stack', value: 'C# / .NET & React' },
      { label: 'Industry Experience', value: 'eXcent (France)' },
      { label: 'Languages', value: 'English · Swahili · French' },
      { label: 'Base', value: 'Nairobi, Kenya' },
    ],
  },

  links: {
    email: 'antonywangai05@gmail.com' as string | null,
    emailPlaceholder: 'antonywangai05@gmail.com',
    phone: '+254720649614' as string | null,
    github: 'https://github.com/AntonyWangai/' as string | null,
    githubPlaceholder: 'github.com/AntonyWangai',
    linkedin: 'https://www.linkedin.com/in/antony-wangai-5837bb225' as string | null,
    linkedinPlaceholder: 'linkedin.com/in/antony-wangai-5837bb225',
    cvUrl: `${import.meta.env.BASE_URL}Antony-Wangai-CV.pdf` as string | null,
    domainPlaceholder: 'antonywangai.dev',
  },

  about: {
    heading: 'My journey in technology',
    lead:
      'A Computer Science engineer-in-progress bridging academic foundations in Kenya with industrial software engineering experience in France.',
    paragraphs: [
      'My path in software engineering has taken me from Dedan Kimathi University of Technology (DeKUT) in Nyeri, Kenya, to an international engineering exchange at CESI in Toulouse, France—supported by a French Embassy in Kenya scholarship—and into an industrial software engineering internship at eXcent in Pujaudran.',
      'Across these environments, I have worked across the full software development lifecycle: analyzing requirements, designing clean application architecture, building ASP.NET Core APIs and relational databases, crafting desktop and web interfaces, and participating in testing, debugging, and stakeholder demonstrations.',
      'Long term, I want to bring this international engineering perspective back to digital transformation across Kenya and Africa—building reliable systems in fintech, industrial software, and enterprise digitalisation, while mentoring emerging Kenyan software engineers.',
    ],
    strengths: [
      {
        title: 'Backend & .NET Engineering',
        detail:
          'Strong focus on C#, .NET, ASP.NET Core Web API, Entity Framework Core, SQL Server, and PostgreSQL.',
      },
      {
        title: 'Architecture & Patterns',
        detail:
          'Practical application of Clean Architecture, DDD, CQRS, MVVM, and object-oriented design.',
      },
      {
        title: 'System Integration',
        detail:
          'Experience connecting software with external industrial systems using REST APIs, TCP/IP, and XML.',
      },
      {
        title: 'Full-Stack Delivery',
        detail:
          'Building end-to-end interfaces in React/TypeScript and desktop clients in WinUI 3, WPF, and XAML.',
      },
    ],
  },

  experience: [
    {
      id: 'excent',
      role: 'Software Developer / Engineering Intern (PFE)',
      company: 'eXcent',
      location: 'Pujaudran, France',
      period: 'April 2026 – November 2026',
      type: 'Industrial Engineering Internship · PFE Soutenance Completed',
      projectTitle: 'Software License Monitoring & Management Application',
      summary:
        'Worked within an industrial engineering environment to design and build a desktop license monitoring and supervision application tracking software usage across users and machines, particularly within the Siemens industrial software ecosystem.',
      contributions: [
        'Developed a desktop license monitoring application using C#, .NET, WinUI 3, WPF, and XAML to track software license usage across users and machines.',
        'Implemented data processing services to analyse license activity logs, calculate license states, and track active sessions and usage duration.',
        'Designed a modular service architecture for license management, user aggregation, device tracking, and session history applying MVVM, DDD, CQRS, and Clean Architecture.',
        'Built a dynamic XAML dashboard featuring KPI cards and data grids for real-time license activity monitoring with automated background data refresh.',
        'Developed backend services with ASP.NET Core Web API, Entity Framework Core, SQL Server, and T-SQL, integrating Siemens licensing systems via TCP/IP and XML.',
        'Participated across requirements analysis, testing, debugging, Git collaboration, and final-year project demonstrations (soutenance).',
      ],
      technologies: [
        'C#',
        '.NET',
        'ASP.NET Core Web API',
        'Entity Framework Core',
        'SQL Server',
        'T-SQL',
        'WinUI 3',
        'WPF',
        'XAML',
        'TCP / XML',
        'DDD / CQRS / MVVM',
        'Git',
      ],
      outcome:
        'Successfully completed the PFE internship and final presentation, gaining hands-on experience delivering reliable enterprise software in a French industrial engineering context.',
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'excent-license-manager',
      title: 'eXcent License Manager',
      category: 'Enterprise & Industrial Software',
      contextLabel: 'Professional Internship / PFE',
      contextType: 'professional',
      summary:
        'An enterprise software application built during my final-year engineering internship in France to manage, monitor, and supervise industrial software licences.',
      overview:
        'Developed inside an industrial engineering setting at eXcent, this application centralizes software licence inventory, supervision, and reporting—specifically addressing workflows around Siemens industrial software ecosystems.',
      capabilities: [
        'Centralized software licence inventory, status supervision, and reporting views.',
        'Integration with Siemens licensing systems via TCP socket communication and XML data exchange.',
        'Relational data persistence and querying backed by SQL Server, T-SQL, and Entity Framework Core.',
        'Structured desktop UI built with WinUI 3, WPF, and XAML following MVVM separation.',
      ],
      stack: [
        'C#',
        '.NET',
        'ASP.NET Core Web API',
        'Entity Framework Core',
        'SQL Server',
        'T-SQL',
        'WinUI 3',
        'WPF',
        'XAML',
        'TCP / XML',
        'MVVM',
        'DDD',
        'CQRS',
      ],
      architecture: [
        {
          layer: 'Presentation',
          tech: 'WinUI 3 · WPF · XAML (MVVM)',
          detail: 'Desktop operator views for licence supervision, inventory filtering, and reporting.',
        },
        {
          layer: 'Application & Domain',
          tech: 'C# · .NET · DDD · CQRS',
          detail: 'Separated read/write flows and domain models following Clean Architecture principles.',
        },
        {
          layer: 'Services & Integration',
          tech: 'ASP.NET Core Web API · TCP · XML',
          detail: 'API layer and network protocol adapters interfacing with Siemens licensing tools.',
        },
        {
          layer: 'Data Persistence',
          tech: 'EF Core · SQL Server · T-SQL',
          detail: 'Structured database schema and queries for licence records and audit history.',
        },
      ],
      engineeringTakeaways: [
        'Distinguishing professional industrial engineering constraints from standalone projects: reliability, external system integration, and clear architecture.',
        'Maintaining strict separation of concerns across UI, domain logic, and infrastructure.',
      ],
      confidentialityNote:
        'Developed in a professional internship/PFE context at eXcent. Architectural details are presented at a high level to respect company confidentiality.',
      repoName: 'eXcentLicenseManager',
    },
    {
      id: 'spreadcapital',
      title: 'SpreadCapital',
      category: 'Fintech · Full-Stack Web Application',
      contextLabel: 'Full-Stack Engineering Project',
      contextType: 'fullstack',
      summary:
        'A full-stack financial web application pairing an ASP.NET Core REST API and PostgreSQL database with a modern React and TypeScript interface.',
      overview:
        'SpreadCapital demonstrates applying C# and .NET backend engineering outside an industrial context—delivering secure, role-aware financial workflows with clear separation between customer-facing and administrative experiences.',
      capabilities: [
        'Authentication and Role-Based Access Control (RBAC) separating customer and administrative capabilities.',
        'Dedicated customer-facing workflows alongside administrative management interfaces.',
        'RESTful ASP.NET Core backend endpoints connected to PostgreSQL via Entity Framework Core and Npgsql.',
        'Type-safe React and TypeScript frontend consuming backend APIs.',
      ],
      stack: [
        'C#',
        'ASP.NET Core',
        'Entity Framework Core',
        'PostgreSQL',
        'Npgsql',
        'REST APIs',
        'React',
        'TypeScript',
        'RBAC',
      ],
      architecture: [
        {
          layer: 'Frontend Client',
          tech: 'React · TypeScript',
          detail: 'Responsive customer and admin interfaces with strongly typed API integration.',
        },
        {
          layer: 'Backend API',
          tech: 'ASP.NET Core · REST · RBAC',
          detail: 'Authentication, authorization policies, and financial business workflow endpoints.',
        },
        {
          layer: 'Data Access & Storage',
          tech: 'EF Core · Npgsql · PostgreSQL',
          detail: 'Relational data modeling and persistence tailored for PostgreSQL.',
        },
      ],
      engineeringTakeaways: [
        'Translating .NET architecture practices into modern web fintech workflows.',
        'Designing clean API contracts and role-based access boundaries between user tiers.',
      ],
    },
    {
      id: 'developer-portfolio',
      title: 'Personal Developer Portfolio',
      category: 'Personal Branding · Frontend Web',
      contextLabel: 'Live Site · Built with React & Vite',
      contextType: 'personal',
      summary:
        'An editorial, high-clarity portfolio engineered to present my international experience, .NET specialization, and full-stack architecture work.',
      overview:
        'Built with React, TypeScript, Vite, and Tailwind CSS, this site prioritizes typography, accessibility, responsive layout discipline, and honest technical storytelling without artificial metrics.',
      capabilities: [
        'Centralized, strongly typed portfolio data model for maintainable updates.',
        'Accessible dark and light themes with persisted user preference.',
        'Interactive architecture & case-study breakdowns for featured engineering projects.',
        'Responsive editorial layout optimized for recruiters and engineering managers.',
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Responsive UI'],
      architecture: [
        {
          layer: 'UI & Styling',
          tech: 'React 19 · Tailwind CSS v4',
          detail: 'Token-driven light/dark themes, keyboard-accessible modals, and editorial spacing.',
        },
        {
          layer: 'Content Layer',
          tech: 'TypeScript Data Schema',
          detail: 'Single source of truth separating verified experience from placeholder links.',
        },
      ],
      engineeringTakeaways: [
        'Communicating engineering clarity in under 30 seconds through hierarchy and restraint.',
      ],
      isCurrentSite: true,
    },
  ] as ProjectItem[],

  skillGroups: [
    {
      id: 'backend',
      title: 'Backend & .NET Ecosystem',
      proficiencyLabel: 'Primary Specialization',
      description: 'Core server-side stack used across professional internship and full-stack projects.',
      items: [
        'C#',
        '.NET',
        'ASP.NET Core',
        'ASP.NET Core Web API',
        'Entity Framework Core',
        'REST APIs',
        'Npgsql',
        'Java',
      ],
    },
    {
      id: 'frontend',
      title: 'Web & Desktop Interfaces',
      proficiencyLabel: 'Demonstrated Experience',
      description: 'Building responsive web applications and Windows desktop engineering tools.',
      items: [
        'React',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'WinUI 3',
        'WPF',
        'XAML',
        'Angular',
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Data Access',
      proficiencyLabel: 'Demonstrated Experience',
      description: 'Relational schema design, querying, and ORM integration.',
      items: ['Microsoft SQL Server', 'PostgreSQL', 'T-SQL', 'SQL', 'Database Design'],
    },
    {
      id: 'architecture',
      title: 'Architecture & Patterns',
      proficiencyLabel: 'Applied Practices',
      description: 'Structuring maintainable, testable enterprise and web software.',
      items: [
        'Object-Oriented Programming',
        'Clean Architecture',
        'Domain-Driven Design (DDD)',
        'CQRS',
        'MVVM',
        'Event-Driven Programming',
        'Software Design Patterns',
        'API Integration',
      ],
    },
    {
      id: 'tools',
      title: 'Protocols, Tools & Industrial Tech',
      proficiencyLabel: 'Project & Lab Exposure',
      description: 'Version control, network diagnostics, and industrial automation environments.',
      items: [
        'Git',
        'GitHub',
        'TCP/IP',
        'XML',
        'Wireshark',
        'Siemens TIA Portal',
        'STEP 7',
        'WinCC',
        'PLCSIM',
      ],
    },
    {
      id: 'interests',
      title: 'Additional Areas of Interest',
      proficiencyLabel: 'Coursework & Exploration',
      description: 'Domains explored through academic coursework and long-term career direction.',
      items: [
        'Artificial Intelligence',
        'Machine Learning',
        'ML.NET',
        'Industrial Automation',
        'Fintech Systems',
        'Cloud Deployment',
        'System Optimisation',
      ],
    },
  ] as SkillGroup[],

  education: [
    {
      id: 'cesi',
      institution: 'CESI Engineering School',
      shortName: 'CESI Toulouse',
      degree: 'International Engineering Exchange Programme (Bac+5 Curriculum)',
      period: 'September 2025 – October 2026',
      location: 'Toulouse / Labège, France',
      status: 'Completed · French Embassy Scholarship',
      highlights: [
        'Selected for an international engineering exchange supported by a French Embassy in Kenya scholarship.',
        'Completed advanced engineering coursework focused on C# and .NET application development.',
        'Studied software engineering practices, algorithms and data structures, and artificial intelligence & machine learning.',
      ],
    },
    {
      id: 'dekut',
      institution: 'Dedan Kimathi University of Technology (DeKUT)',
      shortName: 'DeKUT',
      degree: 'Bachelor of Science in Computer Science',
      period: '2022 – 2026',
      location: 'Nyeri, Kenya',
      status: 'First Class Honours',
      highlights: [
        'Developed practical software projects involving backend development, cloud deployment, and system optimisation.',
        'Core coursework in software engineering, algorithms & data structures, OOP, database management, computer networks, and AI/ML.',
        'Achieved First Class Honours, the highest honours classification in the Kenyan university system.',
      ],
    },
    {
      id: 'starehe',
      institution: "Starehe Boys' Centre and School",
      shortName: 'Starehe',
      degree: 'Secondary Education',
      period: 'Kenya',
      location: 'Nairobi, Kenya',
      status: 'Alumnus',
      highlights: [
        'Foundational academic leadership, discipline, and community engagement.',
      ],
    },
  ] as EducationItem[],

  achievements: [
    {
      id: 'french-embassy',
      title: 'French Embassy in Kenya Scholarship',
      context: 'Academic Merit · International Mobility',
      description:
        'Awarded a French Embassy semester scholarship supporting international engineering studies in France.',
      category: 'Scholarship',
    },
    {
      id: 'cesi-exchange',
      title: 'CESI Engineering Exchange (Bac+5)',
      context: 'Toulouse, France · 2025–2026',
      description:
        'Joined a higher-level French engineering curriculum emphasizing applied software engineering and .NET development.',
      category: 'International',
    },
    {
      id: 'pfe-excent',
      title: 'Industrial PFE Internship & Soutenance',
      context: 'eXcent, Pujaudran · 2026',
      description:
        'Delivered a production-oriented licence management application and successfully completed the final-year engineering presentation.',
      category: 'Engineering',
    },
    {
      id: 'retser-volunteering',
      title: 'Volunteer English Teacher — RETSER',
      context: 'Toulouse, France',
      description:
        'Volunteered teaching English in Toulouse while actively developing French proficiency (B1 progressing to B2) and engaging in running, gym training, and football.',
      category: 'Community',
    },
  ] as AchievementItem[],

  careerFocus: {
    targetRoles: [
      'Software Engineer',
      'Full-Stack Developer',
      '.NET / C# Developer',
      'Backend Engineer',
      'Enterprise Application Developer',
    ],
    markets: ['Kenya', 'France', 'International / Remote'],
    sectors: ['Fintech & Digital Banking', 'Industrial Software', 'Enterprise Digitalisation'],
  },
};
