export const businessIdentity = {
  name: 'Nirmal Perera',
  monogram: 'NP',
  positioning: 'Independent Web Developer',
  tagline: 'Building modern websites that help businesses grow.',
  location: 'Sri Lanka · Working with clients worldwide',
  timezoneNote: 'GMT+5:30 · Flexible overlap for UK, EU, US & APAC',
  email: 'nirmalperera2509@gmail.com',
  phoneDisplay: '+94 75 890 8057',
  phoneHref: 'tel:+94758908057',
  linkedin: 'https://www.linkedin.com/in/nirmal-perera-65446b252/',
  github: 'https://github.com/nirmal-404',
  baseUrl: 'https://nirmalperera.me',
};

export const businessNavLinks = [
  { label: 'Home', to: '/business' },
  { label: 'Services', to: '/business/services' },
  { label: 'Work', to: '/business/work' },
  { label: 'About', to: '/business/about' },
  { label: 'Contact', to: '/business/contact' },
];

export const businessSeoByRoute = {
  home: {
    title: 'Nirmal Perera — Independent Web Developer',
    description:
      'Building modern websites that help businesses grow. Portfolio & business websites, custom web applications, graphic design, AI solutions, automation, and cloud integrations.',
    url: 'https://nirmalperera.me/business',
  },
  services: {
    title: 'Services | Nirmal Perera — Independent Web Developer',
    description:
      'Portfolio and business websites, landing pages, website redesigns, custom software, graphic design, AI-powered solutions, automation, and cloud integrations.',
    url: 'https://nirmalperera.me/business/services',
  },
  work: {
    title: 'Selected Work | Nirmal Perera — Independent Web Developer',
    description:
      'Explore business-oriented concept projects and live web applications designed to help companies present clearly and grow.',
    url: 'https://nirmalperera.me/business/work',
  },
  about: {
    title: 'About | Nirmal Perera — Independent Web Developer',
    description:
      'Learn how Nirmal Perera partners directly with businesses worldwide to design and build modern websites, software applications, and cloud-ready solutions.',
    url: 'https://nirmalperera.me/business/about',
  },
  contact: {
    title: 'Start a Project | Nirmal Perera — Independent Web Developer',
    description:
      'Have a website, redesign, or custom software project in mind? Send a project enquiry to Nirmal Perera and receive a clear response within 24 hours.',
    url: 'https://nirmalperera.me/business/contact',
  },
};

export const businessServices = [
  {
    id: 'websites',
    number: '01',
    icon: 'globe',
    title: 'Portfolio and Business Websites',
    shortDesc:
      'High-converting personal portfolios, landing pages, website redesigns, and modern company websites engineered for speed, SEO clarity, and refined brand presence.',
    fullDesc:
      'Your website is often the first conversation a prospective international client has with your company. Whether launching a new company site, a focused campaign landing page, or modernizing an outdated website, I craft fast, responsive experiences that earn trust and convert visitors.',
    idealFor: 'Consultancies, service firms, agencies, founders, and growing businesses.',
    highlights: ['Responsive UI', 'SEO & Performance', 'Landing Pages & Redesigns'],
    deliverables: [
      'Custom responsive design tailored to your brand',
      'Focused landing pages or structured multi-page architecture',
      'Modern redesigns for slow or outdated websites',
      'Technical SEO foundations & metadata setup',
    ],
  },
  {
    id: 'software',
    number: '02',
    icon: 'code',
    title: 'Custom Software & Web Applications',
    shortDesc:
      'End-to-end full-stack web applications, dashboards, client portals, and scalable APIs tailored to your exact product and engineering requirements.',
    fullDesc:
      'When off-the-shelf templates fall short, I engineer custom frontends and full-stack web applications using modern frameworks—connecting cleanly with your existing workflows, databases, and third-party services.',
    idealFor: 'Businesses needing interactive portals, SaaS products, or bespoke workflows.',
    highlights: ['React & Next.js', 'Node.js & Spring Boot', 'REST & GraphQL'],
    deliverables: [
      'Modular React / Next.js frontend architecture',
      'Scalable backend APIs and database design',
      'Authentication, admin dashboards, and custom forms',
      'Clean, documented codebase with smooth handover',
    ],
  },
  {
    id: 'design',
    number: '03',
    icon: 'pen',
    title: 'Social Media Design & Graphic Design',
    shortDesc:
      'Cohesive visual assets, campaign graphics, and brand-aligned digital creatives designed to elevate your online presence.',
    fullDesc:
      'Strong digital products work best when your visual presentation across web and social channels feels unified. I design clean marketing visuals, campaign assets, and UI creatives aligned with your brand identity.',
    idealFor: 'Brands launching new websites, campaigns, or recurring digital content.',
    highlights: ['Brand Visuals', 'Social Campaigns', 'UI Assets'],
    deliverables: [
      'Campaign and social media creative templates',
      'Brand-consistent web graphics and hero visuals',
      'Launch announcement and promotional assets',
      'Web-ready exported formats for fast delivery',
    ],
  },
  {
    id: 'ai',
    number: '04',
    icon: 'bot',
    title: 'AI-Powered Solutions',
    shortDesc:
      'Intelligent workflows, LLM integrations, and smart assistants that turn data and user interactions into practical product features.',
    fullDesc:
      'Add practical AI capabilities to your website or business software without unnecessary hype—from guided customer assistants and smart document search to automated triage and summarization workflows.',
    idealFor: 'Teams looking to integrate practical LLM features into existing products.',
    highlights: ['LLM Workflows', 'Smart Search', 'AI Assistants'],
    deliverables: [
      'Custom LLM API integrations and prompt pipelines',
      'Context-aware assistants and smart search flows',
      'Structured validation and safe fallback handling',
      'Seamless integration into your web application',
    ],
  },
  {
    id: 'automation',
    number: '05',
    icon: 'workflow',
    title: 'Business Solutions & Automation',
    shortDesc:
      'Streamlined internal tools, multi-level approval systems, inventory workflows, and automated notifications that eliminate manual friction.',
    fullDesc:
      'Replace repetitive spreadsheets and manual email handoffs with purpose-built internal portals, approval pipelines, and automated operational tools tailored to how your team actually works.',
    idealFor: 'Operations teams outgrowing manual tracking and disconnected spreadsheets.',
    highlights: ['Process Automation', 'Internal Portals', 'Event Pipelines'],
    deliverables: [
      'Role-based internal portals and dashboards',
      'Multi-step approval and tracking workflows',
      'Automated email, webhook, and status notifications',
      'Reliable audit trails and reporting views',
    ],
  },
  {
    id: 'cloud',
    number: '06',
    icon: 'cloud',
    title: 'Cloud Solutions & Integrations',
    shortDesc:
      'Containerized deployments, cloud storage pipelines, third-party API integrations, and resilient microservice infrastructure.',
    fullDesc:
      'Ensure your website and web applications run reliably in production with clean cloud hosting, automated CI/CD pipelines, media storage, payment gateways, and third-party API integrations.',
    idealFor: 'Growing platforms needing dependable hosting, APIs, and automated delivery.',
    highlights: ['Docker & Kubernetes', 'CI/CD Pipelines', 'Third-Party APIs'],
    deliverables: [
      'Production cloud hosting and domain configuration',
      'Payment, CRM, email, and storage integrations',
      'Containerized services and CI/CD deployment workflows',
      'Monitoring readiness and performance tuning',
    ],
  },
];

export const businessProcessSteps = [
  {
    step: '01',
    title: 'Discovery & Scope',
    description:
      'We clarify your business goals, target audience, required pages or features, and timeline in a focused kickoff conversation.',
  },
  {
    step: '02',
    title: 'Structure & Design',
    description:
      'I map out page architecture, content hierarchy, and a cohesive visual direction tailored to your brand.',
  },
  {
    step: '03',
    title: 'Build & Iterate',
    description:
      'Your website or application is built with clean, responsive code and shared via live staging links for direct review.',
  },
  {
    step: '04',
    title: 'Launch & Handover',
    description:
      'Final performance, SEO, and cross-device checks followed by smooth deployment and clear documentation.',
  },
];

export const businessProjects = [
  {
    id: 'northstar-advisory',
    title: 'Northstar Advisory',
    category: 'Portfolio and Business Websites',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',
    summary:
      'A calm, authoritative corporate website concept for a boutique financial and operations consultancy serving international founders.',
    objective:
      'Replace generic consultancy clutter with a structured layout that communicates credibility, practice areas, and a low-friction consultation flow.',
    solution:
      'Structured a multi-page layout with scannable service matrices, leadership profiles, and a scoped enquiry workflow designed for executive visitors.',
    deliverables: ['Brand UI System', 'Practice Area Architecture', 'Consultation Booking Flow'],
    stack: ['React', 'Tailwind CSS', 'TypeScript', 'SEO Metadata'],
    previewTheme: {
      tag: 'B2B Advisory',
      mockupTitle: 'Strategic clarity for growing enterprises.',
      mockupRows: ['Practice Overview', 'Advisory Retainers', 'Executive Briefings'],
    },
    liveUrl: null,
  },
  {
    id: 'kinetix-cloud',
    title: 'Kinetix Cloud Platform',
    category: 'Portfolio and Business Websites',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',
    summary:
      'A high-contrast SaaS product launch landing page concept focused on clear feature storytelling, transparent tier comparison, and demo requests.',
    objective:
      'Help technical buyers understand a developer workflow platform within seconds without heavy clutter slowing down the page.',
    solution:
      'Designed an intentional hero with interactive feature tabs, concise product specification blocks, and a clean demo request flow.',
    deliverables: ['Product Landing Page', 'Pricing Comparison UI', 'Demo Enquiry Form'],
    stack: ['Next.js', 'React', 'Framer Motion', 'Tailwind CSS'],
    previewTheme: {
      tag: 'SaaS Launch',
      mockupTitle: 'Ship operational workflows without the overhead.',
      mockupRows: ['99.9% Uptime Architecture', 'Role-Based Access', 'API Webhooks'],
    },
    liveUrl: null,
  },
  {
    id: 'ncr-solutions',
    title: 'NCR Solutions',
    category: 'Custom Software & Web Applications',
    badge: 'Live Showcase',
    isConcept: false,
    year: 'Production',
    summary:
      'Production web presence and operational digital project showcase built for business software and automation solutions.',
    objective:
      'Establish a clean online storefront for business software services with direct project showcases and straightforward contact pathways.',
    solution:
      'Built a fast, responsive React application deployed on Vercel featuring structured solution cards and mobile-first navigation.',
    deliverables: ['Responsive Web App', 'Solutions Showcase', 'Cloud Deployment'],
    stack: ['React', 'Tailwind CSS', 'Vercel'],
    previewTheme: {
      tag: 'Business Systems',
      mockupTitle: 'Practical software & automation for operations.',
      mockupRows: ['Custom Web Apps', 'Business Workflows', 'Cloud Hosting'],
    },
    liveUrl: 'https://ncrsolutions.vercel.app',
  },
  {
    id: 'atelier-forma',
    title: 'Atelier Forma',
    category: 'Portfolio and Business Websites',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',
    summary:
      'A minimal portfolio and website redesign concept for an independent architectural and interior design studio.',
    objective:
      'Modernize a slow, image-heavy legacy site into an accessible, fast-loading showcase where residential and commercial briefs stand out.',
    solution:
      'Created generous whitespace-driven project grids, crisp typographic hierarchy, and a guided project-brief intake form.',
    deliverables: ['Redesign Concept', 'Project Case Study Layout', 'Responsive Grid System'],
    stack: ['React', 'Responsive Grid', 'Accessible UI'],
    previewTheme: {
      tag: 'Studio Redesign',
      mockupTitle: 'Thoughtful spaces shaped by light and proportion.',
      mockupRows: ['Residential Spaces', 'Commercial Interiors', 'Design Consultation'],
    },
    liveUrl: null,
  },
  {
    id: 'meridian-clinic',
    title: 'Meridian Dental & Care',
    category: 'Business Solutions & Automation',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',
    summary:
      'A calm, patient-friendly clinic website and booking workflow concept featuring treatment guides, practitioner profiles, and mobile appointment requests.',
    objective:
      'Make finding treatments, hours, and booking an appointment effortless for patients on mobile devices.',
    solution:
      'Organized treatments by patient need with accessible contrast ratios, clear location/hours cards, and an intuitive appointment request form.',
    deliverables: ['Patient-First IA', 'Treatment Directory', 'Appointment Request UI'],
    stack: ['React', 'Tailwind CSS', 'WCAG AA Contrast'],
    previewTheme: {
      tag: 'Healthcare Web',
      mockupTitle: 'Modern dental care designed around patient comfort.',
      mockupRows: ['General & Preventive', 'Practitioner Profiles', 'Book Appointment'],
    },
    liveUrl: null,
  },
];

export const businessPrinciples = [
  {
    title: 'Direct Collaboration',
    description:
      'You work directly with the developer designing and writing the code—no account managers, handoff friction, or agency markups.',
  },
  {
    title: 'Built for Clarity & Speed',
    description:
      'Every layout prioritizes clear messaging, fast page loads, semantic HTML, and intuitive navigation across desktop and mobile.',
  },
  {
    title: 'Clean, Maintainable Code',
    description:
      'No bloated page builders. Your website or web app is built with modern engineering standards so future updates stay straightforward.',
  },
  {
    title: 'International Remote Workflow',
    description:
      'Structured async updates, shared staging links, and flexible meeting overlap for businesses across time zones.',
  },
];

export const businessFaq = [
  {
    question: 'What types of businesses do you work with?',
    answer:
      'I partner with startups, consultancies, service providers, and small-to-medium businesses looking for a credible, modern web presence, custom web application, or workflow automation.',
  },
  {
    question: 'How does the process work for international clients?',
    answer:
      'Everything runs smoothly remotely: we start with a short discovery call or written brief, align on scope and milestones, and collaborate through regular staging previews and clear async updates.',
  },
  {
    question: 'Do you redesign existing websites as well as build from scratch?',
    answer:
      'Yes. Whether you are launching something new or replacing an outdated, slow, or non-responsive website, we can audit what you have and build a cleaner, faster version.',
  },
  {
    question: 'What happens after the project launches?',
    answer:
      'You receive the full deployed website or application, source code ownership, and clear documentation. Ongoing support or feature additions can also be arranged whenever you need them.',
  },
];
