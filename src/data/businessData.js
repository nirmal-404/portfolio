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
  baseUrl: 'https://nirmal.is-a.dev',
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
    url: 'https://nirmal.is-a.dev/business',
  },
  services: {
    title: 'Services | Nirmal Perera — Independent Web Developer',
    description:
      'Portfolio and business websites, landing pages, website redesigns, custom software, graphic design, AI-powered solutions, automation, and cloud integrations.',
    url: 'https://nirmal.is-a.dev/business/services',
  },
  work: {
    title: 'Selected Work | Nirmal Perera — Independent Web Developer',
    description:
      'Explore business-oriented concept projects and live web applications designed to help companies present clearly and grow.',
    url: 'https://nirmal.is-a.dev/business/work',
  },
  about: {
    title: 'About | Nirmal Perera — Independent Web Developer',
    description:
      'Learn how Nirmal Perera partners directly with businesses worldwide to design and build modern websites, software applications, and cloud-ready solutions.',
    url: 'https://nirmal.is-a.dev/business/about',
  },
  contact: {
    title: 'Start a Project | Nirmal Perera — Independent Web Developer',
    description:
      'Have a website, redesign, or custom software project in mind? Send a project enquiry to Nirmal Perera and receive a clear response within 24 hours.',
    url: 'https://nirmal.is-a.dev/business/contact',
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
    id: 'greenscape',
    title: 'GreenScape Landscaping',
    category: 'Portfolio and Business Websites',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',

    imageUrl:
      '/projects/business/green-scape-hazel.vercel.app_.png',

    summary:
      'A modern business website concept for a professional landscaping and garden design company, showcasing outdoor transformations and property maintenance services.',

    objective:
      'Create a strong digital presence for a landscaping business that communicates service quality, showcases completed projects, and generates customer enquiries.',

    solution:
      'Designed a responsive business website with an image-focused hero section, landscaping service categories, project showcases, customer testimonials, and clear enquiry pathways.',

    deliverables: [
      'Business Website Design',
      'Landscaping Services Showcase',
      'Project Gallery',
      'Customer Enquiry Flow',
    ],

    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],

    previewTheme: {
      tag: 'Landscaping & Garden Design',
      mockupTitle:
        'Transforming outdoor spaces into something extraordinary.',
      mockupRows: [
        'Landscape Design',
        'Garden Maintenance',
        'Outdoor Transformations',
      ],
    },

    liveUrl: 'https://green-scape-hazel.vercel.app/',
  },

  {
    id: 'purespace',
    title: 'PureSpace Cleaning Services',
    category: 'Portfolio and Business Websites',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',

    imageUrl:
      '/projects/business/pure-space-iota.vercel.app_.png',

    summary:
      'A professional website concept for a residential and commercial cleaning company, designed to communicate reliability, service quality, and convenience.',

    objective:
      'Help customers quickly understand available cleaning services, build trust in the business, and request cleaning appointments through a straightforward digital experience.',

    solution:
      'Created a clean, modern website with dedicated service sections, service highlights, customer testimonials, and an intuitive quotation and enquiry flow.',

    deliverables: [
      'Business Website Design',
      'Cleaning Services Showcase',
      'Quotation Request Flow',
      'Responsive UI System',
    ],

    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],

    previewTheme: {
      tag: 'Residential & Commercial Cleaning',
      mockupTitle:
        'A cleaner space. A better everyday experience.',
      mockupRows: [
        'Residential Cleaning',
        'Commercial Cleaning',
        'Deep Cleaning Services',
      ],
    },

    liveUrl: 'https://pure-space-iota.vercel.app/',
  },

  {
    id: 'buildcraft',
    title: 'BuildCraft Construction',
    category: 'Portfolio and Business Websites',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',

    imageUrl:
      '/projects/business/build-craft-ivory.vercel.app_.png',

    summary:
      'A modern corporate website concept for a construction and home renovation business, highlighting completed projects, construction capabilities, and professional services.',

    objective:
      'Establish a credible online presence that allows potential customers to explore construction services, review project work, and submit renovation or construction enquiries.',

    solution:
      'Developed a responsive website concept featuring project portfolios, construction service categories, visual case studies, and structured customer enquiry pathways.',

    deliverables: [
      'Corporate Website Design',
      'Construction Services Showcase',
      'Project Portfolio',
      'Customer Enquiry Flow',
    ],

    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],

    previewTheme: {
      tag: 'Construction & Home Renovation',
      mockupTitle:
        'Building better spaces. Creating lasting value.',
      mockupRows: [
        'Residential Construction',
        'Home Renovations',
        'Interior Transformations',
      ],
    },

    liveUrl: 'https://build-craft-ivory.vercel.app/',
  },

  {
    id: 'sahana-woodworks',
    title: 'Sahana Woodworks',
    category: 'Portfolio and Business Websites',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',

    imageUrl:
      '/projects/business/wood-craft-flax.vercel.app_.png',

    summary:
      'A refined furniture and woodworking website concept for a Sri Lankan brand, showcasing thoughtful wooden pieces for everyday living.',

    objective:
      'Present Sahana Woodworks as a premium local furniture maker and help visitors explore collections, understand the brand story, and make enquiries.',

    solution:
      'Created a warm, image-led website concept with elegant typography, curated furniture collections, brand storytelling, and clear paths for customers to browse and contact the business.',

    deliverables: [
      'Furniture Business Website',
      'Product Collection Showcase',
      'Brand Storytelling',
      'Customer Enquiry Flow',
    ],

    stack: ['React', 'TypeScript', 'Tailwind CSS'],

    previewTheme: {
      tag: 'Furniture & Woodworking',
      mockupTitle:
        'Thoughtful wooden furniture for the way we live.',
      mockupRows: [
        'Living Room Furniture',
        'Handcrafted Wood Pieces',
        'Made with care in Sri Lanka',
      ],
    },

    liveUrl: 'https://wood-craft-flax.vercel.app/',
  },

  {
    id: 'freightways-lanka',
    title: 'Freightways Lanka',
    category: 'Logistics Company',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',

    imageUrl:
      '/projects/business/freightways-lanka-website.vercel.app_.png',
    summary:
      'A business website concept for a logistics company, presenting freight services and helping customers connect with the team.',

    objective:
      'Give Freightways Lanka a clear online presence where prospective customers can understand its logistics offering and make enquiries.',

    solution:
      'Created a responsive logistics website concept with company and service information, supported by clear navigation and enquiry pathways.',

    deliverables: [
      'Logistics Business Website',
      'Service Information',
      'Responsive Layout',
      'Customer Enquiry Flow',
    ],

    stack: [],

    previewTheme: {
      tag: 'Freight & Logistics',
      mockupTitle: 'Moving your business forward.',
      mockupRows: ['Freight Services', 'Logistics Solutions', 'Customer Enquiries'],
    },

    liveUrl: 'https://freightways-lanka-website.vercel.app/',
  },

  {
    id: 'new-look-furniture',
    title: 'New Look Furniture',
    category: 'Furniture Store',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',

    imageUrl:
      '/projects/business/new-look-furniture-website.vercel.app_.png',
    summary:
      'A furniture store website concept designed to present products and make it easy for customers to explore the collection.',

    objective:
      'Help New Look Furniture showcase its products online and guide shoppers from browsing to contacting the store.',

    solution:
      'Designed a responsive retail website concept with product-focused presentation, collection browsing, and clear customer contact paths.',

    deliverables: [
      'Furniture Store Website',
      'Product Collection Showcase',
      'Responsive Layout',
      'Customer Contact Flow',
    ],

    stack: [],

    previewTheme: {
      tag: 'Furniture & Home Living',
      mockupTitle: 'Find the right pieces for your home.',
      mockupRows: ['Furniture Collection', 'Product Browsing', 'Store Enquiries'],
    },

    liveUrl: 'https://new-look-furniture-website.vercel.app/',
  },

  {
    id: 'grand-canyon-reception-hall',
    title: 'Grand Canyon Reception Hall',
    category: 'Reception Hall',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',

    imageUrl:
      '/projects/business/grand-canyon-portfolio.vercel.app_.png',
    summary:
      'A reception hall website concept for presenting the venue and helping visitors explore event options and make enquiries.',

    objective:
      'Showcase Grand Canyon as an event venue and make it straightforward for prospective clients to learn more and get in touch.',

    solution:
      'Created a responsive venue website concept with event-focused presentation, venue information, and clear booking enquiry pathways.',

    deliverables: [
      'Reception Hall Website',
      'Venue Presentation',
      'Event Information',
      'Booking Enquiry Flow',
    ],

    stack: [],

    previewTheme: {
      tag: 'Events & Reception Venue',
      mockupTitle: 'A memorable setting for every occasion.',
      mockupRows: ['Venue Details', 'Event Options', 'Booking Enquiries'],
    },

    liveUrl: 'https://grand-canyon-portfolio.vercel.app/',
  },

  {
    id: 'reflex-express',
    title: 'Reflex Express',
    category: 'Logistics Company',
    badge: 'Concept Project',
    isConcept: true,
    year: 'Concept · 2026',

    imageUrl:
      '/projects/business/wood-craft-flax.vercel.app_.png',

    summary:
      'A logistics company website concept presenting the business and its services through a clear, customer-focused experience.',

    objective:
      'Help Reflex Express explain its logistics offering and give customers a direct way to request information.',

    solution:
      'Designed a responsive company website concept with service-focused content, straightforward navigation, and customer enquiry pathways.',

    deliverables: [
      'Logistics Business Website',
      'Service Information',
      'Responsive Layout',
      'Customer Enquiry Flow',
    ],

    stack: [],

    previewTheme: {
      tag: 'Express Logistics',
      mockupTitle: 'Reliable delivery for every journey.',
      mockupRows: ['Express Services', 'Logistics Solutions', 'Customer Enquiries'],
    },

    liveUrl: 'https://reflex-express-website.vercel.app/',
  },

  {
    id: 'ncr-solutions',
    title: 'NCR Solutions',
    category: 'Custom Software & Web Applications',
    badge: 'Live Showcase',
    isConcept: false,
    year: 'Production',

    imageUrl:
      '/projects/business/ncrsolutions.vercel.app_.png',

    summary:
      'A production business website showcasing custom software development, business solutions, and digital automation services.',

    objective:
      'Establish a professional online presence for NCR Solutions, presenting its software capabilities, business services, and project offerings through a clear and accessible digital platform.',

    solution:
      'Built a responsive React application deployed on Vercel, featuring structured solution showcases, professional business presentation, and mobile-first navigation.',

    deliverables: [
      'Responsive Business Website',
      'Solutions Showcase',
      'Project Presentation',
      'Cloud Deployment',
    ],

    stack: ['React', 'Tailwind CSS', 'Vercel'],

    previewTheme: {
      tag: 'Business Systems',
      mockupTitle:
        'Practical software & automation for operations.',
      mockupRows: [
        'Custom Web Applications',
        'Business Workflows',
        'Software & Automation',
      ],
    },

    liveUrl: 'https://ncrsolutions.vercel.app/',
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
