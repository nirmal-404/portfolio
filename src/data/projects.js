const projects = [
    {
        id: 24,
        title: "HealthSense AI",
        description: "A comprehensive hospital management system featuring an AI-powered symptom checker, interactive triage, and microservices architecture.",
        image: "/projects/24_HealthSenseAI.png",
        tags: ["React", "LangGraph", "Microservices", "Docker", "Kubernetes", "Node.js", "Firebase", "Tailwind CSS"],
        category: "AI & Full-Stack",
        featured: true,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/HealthSenseAI" },
        ]
    },
    {
        id: 19,
        title: "Patient Management System",
        description: "Enterprise-grade microservices REST API with Spring Boot, Apache Kafka event streaming, gRPC inter-service communication, and PostgreSQL persistence.",
        image: "/projects/19_patient-management.png",
        tags: ["Java", "Spring Boot", "Microservices", "Kafka", "gRPC", "Protobuf", "PostgreSQL", "LocalStack"],
        category: "Backend & Systems",
        featured: true,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/springboot-patient-managemnt-system" }
        ]
    },
    {
        id: 15,
        title: "FitTrack Microservices",
        description: "Distributed fitness tracking ecosystem with Eureka discovery, Keycloak IAM, RabbitMQ messaging, and Gemini AI-driven health recommendations.",
        image: "/projects/15_fit-tack.png",
        tags: ["Spring Boot", "Eureka", "Keycloak", "RabbitMQ", "Gemini AI", "PostgreSQL", "MongoDB", "Spring Cloud"],
        category: "Backend & Systems",
        featured: true,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/springboot-microservices" },
        ]
    },
    {
        id: 23,
        title: "EcoShore",
        description: "A community waste management & beach cleanup coordination platform with role-based auth, volunteer tracking, and interactive event scheduling.",
        image: "/projects/23_Ecoshore.png",
        tags: ["React", "Node.js", "MongoDB", "Redux", "Firebase", "JWT", "Tailwind CSS", "shadcn/ui"],
        category: "Full-Stack",
        featured: true,
        urls: [
            { module: "(FE)", type: "github", label: "Frontend Code", href: "https://github.com/nirmal-404/EcoShore-Frontend" },
            { module: "(BE)", type: "github", label: "Backend Code", href: "https://github.com/nirmal-404/EcoShore-Backend" }
        ]
    },
    {
        id: 18,
        title: "Asset Management System",
        description: "End-to-end asset procurement lifecycle platform with multi-tier approval workflows, Cloudinary digital asset management, Drizzle ORM, and PayPal billing.",
        image: "/projects/18_asset-management.png",
        tags: ["Next.js", "PostgreSQL", "Drizzle ORM", "Better Auth", "Cloudinary", "PayPal", "shadcn/ui", "React"],
        category: "Full-Stack",
        featured: true,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/asset-manger" }
        ]
    },
    {
        id: 21,
        title: "Feastr Mobile App",
        description: "Cross-platform food discovery and order management mobile app built with React Native, Expo, Appwrite BaaS, and Sentry telemetry.",
        image: "/projects/21_feastr.jpg",
        tags: ["React Native", "Expo", "Appwrite", "Zustand", "NativeWind", "Sentry", "Mobile"],
        category: "Mobile & Desktop",
        featured: true,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/Feastr" }
        ]
    },
    {
        id: 26,
        title: "NCR Solutions",
        description: "Production software solutions, client showcases, and operational digital projects developed for business automation needs.",
        image: "/projects/26_ncrsolutions.png",
        tags: ["React", "Web Apps", "Business Systems", "Tailwind CSS", "Vercel"],
        category: "Full-Stack",
        featured: false,
        urls: [
            { type: "external", label: "Live Demo", href: "https://ncrsolutions.vercel.app" }
        ]
    },
    {
        id: 22,
        title: "Real-time Chat App",
        description: "Instant messaging application featuring real-time websockets, online presence tracking, secure JWT authentication, and MongoDB persistence.",
        image: "/projects/22_chat-app.png",
        tags: ["React", "Socket.IO", "Node.js", "MongoDB", "Zustand", "Tailwind CSS", "daisyUI"],
        category: "Full-Stack",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/ChatApp" }
        ]
    },
    {
        id: 16,
        title: "Finance Tracker Mobile",
        description: "Personal finance and budgeting mobile app with clerk authentication, Upstash Redis caching, and Railway PostgreSQL database.",
        image: "/projects/16_finance-tracker.png",
        tags: ["React Native", "Expo", "Node.js", "Upstash Redis", "Clerk", "PostgreSQL", "Railway"],
        category: "Mobile & Desktop",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/Finance-Tracker-React-Native" },
            { type: "resource", label: "Expo Build", href: "https://expo.dev/accounts/nirmalperera/projects/mobile/builds/7c9baa78-a09e-4e8e-b674-a1d77018c855" },
        ]
    },
    {
        id: 20,
        title: "Restaurant POS Desktop App",
        description: "High-performance offline-first point-of-sale desktop application built with .NET MAUI, XAML, and SQLite for Windows and macOS.",
        image: "/projects/20_restarent-pos.png",
        tags: [".NET MAUI", "C#", "XAML", "SQLite", "Desktop App"],
        category: "Mobile & Desktop",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/Resturant-POS-.NET" }
        ]
    },
    {
        id: 14,
        title: "AI-Powered Math Canvas",
        description: "Interactive visual canvas that recognizes handwritten equations, diagrams, and sketches and solves them in real-time using Gemini Vision API.",
        image: "/projects/14_ai-canvas.png",
        tags: ["React", "TypeScript", "Python", "Gemini API", "Tailwind CSS", "AI"],
        category: "AI & Full-Stack",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/AI-Powered-Handwriting-processor" }
        ]
    },
    {
        id: 13,
        title: "Rasaa Agro E-Commerce",
        description: "Full-stack e-commerce marketplace featuring product cataloging, cart checkout, payment gateway integration, and automated order confirmation emails.",
        image: "/projects/13_mern-ecommerce.png",
        tags: ["MongoDB", "Express", "React", "Node.js", "Redux", "Tailwind CSS", "shadcn/ui"],
        category: "Full-Stack",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/Rasaa-Spices" }
        ]
    },
    {
        id: 12,
        title: "Microservices REST API",
        description: "Modular social architecture with Redis caching layers, Token-Bucket rate limiting, and RabbitMQ asynchronous messaging.",
        image: "/projects/12_nodejs-microservices-backend.png",
        tags: ["Node.js", "Express", "Redis", "Docker", "RabbitMQ", "Cloudinary"],
        category: "Backend & Systems",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/node-concepts-IN/tree/main/social-media-microservice" }
        ]
    },
    {
        id: 11,
        title: "PostgreSQL & Prisma API with Prometheus",
        description: "Containerized REST API built with PostgreSQL and Prisma ORM, instrumented with Prometheus metric scraping and Grafana dashboards.",
        image: "/projects/11_docker-prisma-prometheus-graphan.png",
        tags: ["PostgreSQL", "Prisma", "Prometheus", "Grafana", "Docker", "DevOps"],
        category: "Backend & Systems",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/node-concepts-ad/tree/main/postgres/postgress-with-prisma" }
        ]
    },
    {
        id: 17,
        title: "Modern Blog Platform",
        description: "Full-stack publishing application with Markdown editor, optimistic UI updates, and server actions using Next.js and Drizzle.",
        image: "/projects/17_nextjs-blog.png",
        tags: ["Next.js", "React", "Zustand", "Drizzle", "shadcn/ui", "Better Auth"],
        category: "Full-Stack",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/nextjs-blog" }
        ]
    },
    {
        id: 10,
        title: "PyQt5 Desktop Utility Suite",
        description: "Suite of desktop GUI applications built in Python including an API-connected Weather radar, digital chronometer, and system task trackers.",
        image: "/projects/10_pyqt5-gui-projects.jpg",
        tags: ["Python", "PyQt5", "OpenWeatherMap", "Desktop GUI"],
        category: "Mobile & Desktop",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/python" }
        ]
    },
    {
        id: 9,
        title: "Java MVC E-Commerce System",
        description: "Architectural e-commerce system built with Java Servlets, JSP templates, MySQL, and Tailwind CSS following strict MVC design patterns.",
        image: "/projects/09_jsp-ecommerce.png",
        tags: ["Java", "MVC", "Servlet", "JSP", "MySQL", "Tailwind CSS"],
        category: "Backend & Systems",
        featured: false,
        urls: [
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/oop-group-project" }
        ]
    },
    {
        id: 8,
        title: "Zombie Shooter 2D Game",
        description: "Interactive canvas-based 2D survival shooter game inspired by The Last of Us Part I with custom physics, wave logic, and score tracking.",
        image: "/projects/08_tlou-(-2.0).png",
        tags: ["JavaScript", "HTML5 Canvas", "CSS3", "Game Dev"],
        category: "Foundations & Games",
        featured: false,
        urls: [
            { type: "external", label: "Play Game", href: "https://tlou-2-0.vercel.app" },
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/TLOU---2.0" }
        ]
    },
    {
        id: 7,
        title: "Statistical Data Calculator",
        description: "Web application calculating statistical metrics (mean, median, mode, variance, std deviation) with dynamic data visualization.",
        image: "/projects/07_statistical-calculator.png",
        tags: ["JavaScript", "HTML5", "CSS3", "Math"],
        category: "Foundations & Games",
        featured: false,
        urls: [
            { type: "external", label: "Live Demo", href: "https://statistical-calculator.vercel.app/" },
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/statistical-calculator" }
        ]
    },
    {
        id: 6,
        title: "Web Audio Music Player",
        description: "Interactive music player application with audio controls, playlist management, shuffle/repeat states, and progress scrubber.",
        image: "/projects/06_music-player.png",
        tags: ["JavaScript", "HTML5 Audio", "CSS3"],
        category: "Foundations & Games",
        featured: false,
        urls: [
            { type: "external", label: "Live Demo", href: "https://music-player-khaki-two.vercel.app" },
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/music-player" }
        ]
    },
    {
        id: 5,
        title: "Algorithm Number Sorter",
        description: "Visual number sorting utility demonstrating comparative algorithmic steps with instant visual sorting feedback.",
        image: "/projects/05_number-sorter.png",
        tags: ["JavaScript", "Algorithms", "CSS3"],
        category: "Foundations & Games",
        featured: false,
        urls: [
            { type: "external", label: "Live Demo", href: "https://number-sorting-xi.vercel.app" },
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/number-sorting" }
        ]
    },
    {
        id: 4,
        title: "Interactive Tic-Tac-Toe",
        description: "Classic Tic-Tac-Toe game playable against an intelligent computer opponent with win-condition checking and score keeping.",
        image: "/projects/04_tik-tac-toe.png",
        tags: ["JavaScript", "HTML5", "CSS3"],
        category: "Foundations & Games",
        featured: false,
        urls: [
            { type: "external", label: "Play Game", href: "https://tic-tac-toe-nine-psi-14.vercel.app/" },
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/tic-tac-toe" }
        ]
    },
    {
        id: 3,
        title: "Rock Paper Scissors",
        description: "Interactive browser game against randomized computer moves with round animations and score tracking.",
        image: "/projects/03_rock-paper-scissor.png",
        tags: ["JavaScript", "HTML5", "CSS3"],
        category: "Foundations & Games",
        featured: false,
        urls: [
            { type: "external", label: "Play Game", href: "https://rock-paper-scissor-smoky-delta.vercel.app" },
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/rock-paper-scissor" }
        ]
    },
    {
        id: 2,
        title: "Roman Numeral Converter",
        description: "Numerical string parser and converter translating integers to valid ancient Roman numeral strings.",
        image: "/projects/02_roman-number-converter.png",
        tags: ["JavaScript", "Algorithms", "HTML5"],
        category: "Foundations & Games",
        featured: false,
        urls: [
            { type: "external", label: "Live Demo", href: "https://decimal-to-roman-number-converter.vercel.app/" },
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/decimal-to-roman-number-converter" }
        ]
    },
    {
        id: 1,
        title: "Decimal to Binary Converter",
        description: "Computer science learning tool illustrating recursion and call-stack animation during decimal-to-binary calculations.",
        image: "/projects/01_dec-to-bin-coverter.gif",
        tags: ["JavaScript", "Call Stack", "CSS Animation"],
        category: "Foundations & Games",
        featured: false,
        urls: [
            { type: "external", label: "Live Demo", href: "https://decimal-to-bincry-converter.vercel.app" },
            { type: "github", label: "Source Code", href: "https://github.com/nirmal-404/Decimal-to-bincry-converter" }
        ]
    }
];

export default projects;
