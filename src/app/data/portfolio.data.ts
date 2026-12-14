export interface KpiStat {
  value: string;
  label: string;
}

export interface HighlightFeature {
  title: string;
  description: string;
  icon: 'architecture' | 'sre' | 'fullstack' | 'mentoring';
}

export interface SkillCategory {
  title: string;
  icon: 'backend' | 'frontend' | 'cloud' | 'workflow';
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
  tags: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Gov & Enterprise'
  | 'Full-Stack (.NET + Angular/React)'
  | 'Microservices & SRE';

export interface ProjectItem {
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  badge: 'Enterprise Case Study' | 'Full-Stack Architecture' | 'Microservices & SRE';
  description: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issuerBadge: string;
  issuedDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    profileImage: './myImage.png',
    initials: 'AM',
    firstName: 'Ahmed',
    fullName: 'Ahmed Mahmoud',
    title: 'Senior Software Engineer | SRE & Full-Stack Experience',
    location: 'Riyadh, Saudi Arabia',
    email: 'ahmed.mahmoud.6618@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ahmed-mahmoud-a75835131',
    github: 'https://github.com/e-ahmed-mahmoud', // Update with exact GitHub username
    cvUrl: 'https://drive.google.com/file/d/1ybql_0QK98Wiz372pP0-Ts2PylK8bqAr/view?usp=drive_link',
    availability: 'Open to Senior Full-Stack & SRE Leadership Opportunities',
    heroRoles: [
      'Senior Software Engineer',
      'SRE & Cloud Reliability Engineer',
      'Full-Stack .NET & Angular Architect',
      'Technical Mentor & Instructor',
    ],
    subheadline:
      'Senior Software Engineer with 6+ years of experience designing, optimizing, and maintaining scalable .NET, Angular, and cloud-native platforms in mission-critical enterprise and KSA government environments.',
  },

  heroKpis: [
    { value: '6+', label: 'YEARS EXP.' },
    { value: '10+', label: 'ENTERPRISE & FULL-STACK PLATFORMS' },
    { value: '99.9%', label: 'GOV PLATFORM UPTIME' },
    { value: '100%', label: 'AUTOMATED SRE RECOVERY' },
  ] as KpiStat[],

  about: {
    eyebrow: 'ABOUT ME',
    heading: 'Engineering Reliability at Enterprise Scale',
    paragraphs: [
      'I am a Senior Software Engineer based in Riyadh, Saudi Arabia, bridging the gap between Senior Full-Stack Development (.NET, Angular, React) and Site Reliability Engineering (SRE).',
      "Over the past 6+ years, I have architected, modernized, and safeguarded mission-critical Saudi government and enterprise platforms—including the National Development Fund (NDF), Ministry of Tourism (TLG), and Monsha'at—while actively mentoring B.Sc. and M.Sc. software engineering students across Egypt and KSA.",
    ],
    highlights: [
      {
        title: 'Clean & Microservices Architecture',
        description:
          'DDD, CQRS, Modular Monoliths, and Event-Driven Systems built for long-term scale.',
        icon: 'architecture',
      },
      {
        title: 'High-Availability SRE & Automation',
        description:
          'Automated error recovery, API health probes, and proactive incident reduction.',
        icon: 'sre',
      },
      {
        title: 'Modern Full-Stack Craft',
        description:
          '.NET 9/10 Web APIs paired with Angular 21 (Signals) and React/Next.js frontends.',
        icon: 'fullstack',
      },
      {
        title: 'Technical Leadership & Mentoring',
        description:
          'Enforcing code quality, CI/CD pipelines, and lecturing B.Sc./M.Sc. engineers.',
        icon: 'mentoring',
      },
    ] as HighlightFeature[],
    metrics: [
      { value: '6+', label: 'Years Experience' },
      { value: '4+', label: 'KSA & National Platforms' },
      { value: '7+', label: 'Industry Certifications' },
      { value: 'IEEE', label: 'Published Author' },
    ] as KpiStat[],
  },

  skillCategories: [
    {
      title: 'Backend & Data Architecture',
      icon: 'backend',
      skills: [
        'C#',
        '.NET Core / .NET 9 & 10',
        'ASP.NET MVC & Web API',
        'Blazor',
        'RESTful APIs',
        'Microservices',
        'SignalR',
        'EF Core',
        'Dapper',
        'SQL Server',
        'MongoDB',
        'Redis',
        'Clean Architecture',
        'CQRS & DDD',
      ],
    },
    {
      title: 'Frontend & Modern UI',
      icon: 'frontend',
      skills: [
        'Angular (v10–21, Signals)',
        'React.js',
        'Next.js',
        'TypeScript',
        'JavaScript (ES6+)',
        'RxJS',
        'Angular Material',
        'Tailwind CSS',
        'HTML5 / CSS3',
        'Bootstrap',
      ],
    },
    {
      title: 'SRE, Cloud & DevOps',
      icon: 'cloud',
      skills: [
        'Azure',
        'Google Cloud Platform (GCP)',
        'Docker',
        'Podman',
        'Kubernetes',
        'CI/CD Pipelines',
        'Prometheus',
        'Grafana',
        'Linux (RHEL)',
        'Nginx',
        'SAML2 / SSO',
        'Incident Management',
      ],
    },
    {
      title: 'Workflow Automation & Ecosystem',
      icon: 'workflow',
      skills: [
        'K2 BPM (Workflow Automation)',
        'Hangfire (Background Jobs)',
        'Directus (Headless CMS)',
        'ABP Framework',
        'RabbitMQ',
        'Ocelot API Gateway',
        'Serilog',
        'Git / TFS / Jira',
        'Agile / Scrum',
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      role: 'Senior Software Engineer | SRE Engineer',
      company: 'SURE International Technology',
      location: 'Riyadh, KSA',
      period: 'Mar 2022 – Present',
      type: 'Full-time',
      highlights: [
        'Spearheaded reliability, high availability, and production stability for large-scale KSA government platforms.',
        'Engineered automated SRE recovery tools and API-based health monitors, cutting recurring production incidents and manual operational toil.',
        'Architected backend modules, Directus CMS integrations, SSO authentication, and Linux/Nginx/Podman production deployments.',
        'Mentored developers and enforced Clean Architecture, CI/CD best practices, and performance tuning.',
      ],
      tags: [
        '.NET 9',
        'C#',
        'Directus CMS',
        'Linux (RHEL)',
        'Nginx',
        'Podman',
        'GCP',
        'CI/CD',
        'SRE Automation',
      ],
    },
    {
      role: 'Online Programming Instructor',
      company: 'Freelance',
      location: 'Egypt & KSA',
      period: 'Feb 2021 – Present',
      type: 'Part-time / Mentorship',
      highlights: [
        "Delivered hands-on software engineering and programming training for Master's and undergraduate students across Egypt and KSA.",
        'Taught C#, .NET, SQL, Python, data structures, and practical data visualization.',
      ],
      tags: ['C#', '.NET', 'SQL', 'Python', 'System Design', 'Mentorship'],
    },
    {
      role: 'Software Developer',
      company: 'Human IT Solution (HITS)',
      location: 'Egypt',
      period: 'Nov 2021 – Apr 2022',
      type: 'Full-time',
      highlights: [
        'Built backend microservices (HProfile module) for the national Egypt ICT Skills Portal (MCIT) serving students and job seekers.',
        'Containerized services with Docker to improve scalability and deployment consistency.',
      ],
      tags: ['.NET Core 3.1', 'Microservices', 'SQL Server', 'Docker', 'AngularJS'],
    },
    {
      role: 'ASP.NET Full-Stack Developer',
      company: 'Shadi Systems',
      location: 'Egypt',
      period: 'Jul 2021 – Oct 2021',
      type: 'Full-time',
      highlights: [
        'Developed full-stack web applications using ASP.NET Core MVC, Dapper, SQL Server, and RESTful APIs (including an organizational Employee Medical Insurance Claim System).',
      ],
      tags: ['ASP.NET Core MVC', 'Dapper', 'SQL Server', 'REST APIs'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      title: 'NDF — National Development Fund Platform (KSA)',
      category: 'Gov & Enterprise',
      badge: 'Enterprise Case Study',
      description:
        'Modernized enterprise digital platform using Next.js, TypeScript, and Directus Headless CMS; deployed on RHEL Linux with Nginx, SSL/TLS, Podman, SSO, and Google Cloud Storage.',
      stack: ['Next.js', 'TypeScript', 'Directus', 'GCP', 'Podman', 'Nginx', 'SSO'],
    },
    {
      title: 'TLG — Tourism Licensing Gateway (KSA Ministry of Tourism)',
      category: 'Gov & Enterprise',
      badge: 'Enterprise Case Study',
      description:
        'Maintained mission-critical tourism licensing operations; built .NET 9 Automated Error Recovery background jobs, K2 BPM workflow automation, and remote file server automation tools.',
      stack: ['.NET 9', '.NET Core', 'SAML2', 'K2 BPM', 'SQL Server', 'Payment Gateways'],
      liveUrl: 'https://tlg.mt.gov.sa',
    },
    {
      title: 'E-Commerce Tools Shop — Full-Stack Platform',
      category: 'Full-Stack (.NET + Angular/React)',
      badge: 'Full-Stack Architecture',
      description:
        'Clean Architecture platform featuring Specification Pattern, Redis cart caching, SignalR real-time notifications, Stripe webhooks, HTTP-only cookie auth, and Angular 21 (Signals + Tailwind + Material).',
      stack: ['.NET', 'EF Core', 'Redis', 'Angular 21', 'Signals', 'SignalR', 'Stripe', 'Tailwind'],
      githubUrl: 'https://github.com/ahmed-mahmoud',
    },
    {
      title: 'Survey Basket — Enterprise Survey Platform',
      category: 'Full-Stack (.NET + Angular/React)',
      badge: 'Full-Stack Architecture',
      description:
        'Scalable .NET 10 & Angular 21 survey platform with JWT refresh-token rotation, RBAC, Hangfire background jobs, Serilog structured logging, rate limiting, and API versioning.',
      stack: ['.NET 10', 'Angular 21', 'EF Core', 'Hangfire', 'Serilog', 'JWT / RBAC'],
      githubUrl: 'https://github.com/ahmed-mahmoud',
    },
    {
      title: 'Mobile Store System — Event-Driven Microservices',
      category: 'Microservices & SRE',
      badge: 'Microservices & SRE',
      description:
        'Distributed e-commerce backend built with DDD, CQRS, Ocelot API Gateway, RabbitMQ event bus, JWT auth, and Docker containerization.',
      stack: ['.NET Core', 'Microservices', 'RabbitMQ', 'Ocelot', 'CQRS / DDD', 'Docker'],
      githubUrl: 'https://github.com/ahmed-mahmoud',
    },
    {
      title: "Egypt ICT Skills Portal (MCIT) & Monsha'at SME Platform",
      category: 'Gov & Enterprise',
      badge: 'Enterprise Case Study',
      description:
        'High-scale national platforms supporting workforce enablement and SME services across Egypt and KSA using .NET microservices, SQL Server, and Docker.',
      stack: ['.NET Core', 'ASP.NET MVC', 'Microservices', 'SQL Server', 'Docker'],
      liveUrl: 'https://hitsskills.net',
    },
  ] as ProjectItem[],

  education: {
    degree: 'B.Sc. in Computers and Systems Engineering',
    institution: 'Minia University',
    period: '2014 – 2019',
    grade: 'Good (GPA: 3.0/4.0)',
    graduationProject: {
      title: 'CPS Emulator for Automotive Systems',
      grade: 'Grade: A+',
      stack: ['C++11', 'Qt', 'Multithreading', 'Embedded Linux', 'Socket Programming'],
    },
    publication: {
      title: 'Optimal Control of Lane Keeping System',
      publisher: 'IEEE.org',
      url: 'https://ieeexplore.ieee.org',
    },
    scholarship: {
      title: 'Advanced Front-End Web Development',
      institution: 'FWD Scholarship',
      year: '2021',
    },
  },

  certifications: [
    { title: 'Microsoft Full-Stack Developer', issuer: 'Microsoft' },
    { title: 'Deployment and DevOps', issuer: 'Microsoft' },
    { title: 'Data Structures and Algorithms', issuer: 'Microsoft' },
    { title: 'Google AI Professional Certificate', issuer: 'Google' },
    { title: 'ReactJS & Database Fundamentals', issuer: 'Mahara-Tech ITI' },
  ] as CertificationItem[],
};
