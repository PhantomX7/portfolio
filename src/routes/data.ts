export const portfolioData = {
    // ── Personal ──────────────────────────────────────────────
    name: "Kenichi Xie",
    firstName: "Kenichi",
    lastName: "Xie",
    initials: "KX",
    title: "Backend Engineer",
    greeting: "Hello, I'm",
    description:
        "Backend Engineer with 5+ years of experience specializing in designing, developing, and maintaining scalable, high-performance web services.",
    status: "Available for work",
    resumeLink: "#",
    avatarUrl: "", // leave empty → shows initials

    // ── Navigation ────────────────────────────────────────────
    navLinks: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#projects" },
        { label: "Experience", href: "#experience" },
        { label: "Contact", href: "#contact" },
    ],

    // ── Socials ───────────────────────────────────────────────
    socials: [
        {
            icon: "fab fa-github",
            url: "https://github.com/PhantomX7",
            label: "GitHub",
        },
        {
            icon: "fab fa-linkedin-in",
            url: "https://www.linkedin.com/in/kenichi-xie-4b469a141/",
            label: "LinkedIn",
        },
    ],

    // ── Stats ─────────────────────────────────────────────────
    stats: [
        { number: "5+", label: "Years Experience" },
        { number: "5", label: "Companies" },
        { number: "10+", label: "Projects completed" },
        { number: "3", label: "Awards" },
    ],

    // ── About ─────────────────────────────────────────────────
    about: {
        paragraphs: [
            "I am a Backend Engineer with a strong background in the e-commerce and enterprise software sectors. I am proficient in Golang, Javascript, and PHP (Laravel).",
            "With a proven ability to lead projects, implement robust design patterns, and enhance engineering productivity through test automation and system optimization, I am dedicated to building resilient and fault-tolerant platforms.",
        ],
        info: [
            { label: "Location", value: "Medan, Indonesia" },
            { label: "Email", value: "Kenichixie@gmail.com" },
            { label: "Education", value: "B.S. Computer Science" },
            { label: "Experience", value: "5+ Years" },
        ],
        techStack: [
            {
                category: "Languages",
                items: [
                    { name: "Golang", icon: "fas fa-code" },
                    { name: "PHP", icon: "fab fa-php" },
                    { name: "JavaScript", icon: "fab fa-js" },
                    { name: "Java", icon: "fab fa-java" },
                    { name: "Python", icon: "fab fa-python" },
                ],
            },
            {
                category: "Frameworks & Concepts",
                items: [
                    { name: "Gin", icon: "fas fa-cogs" },
                    { name: "Laravel", icon: "fab fa-laravel" },
                    { name: "Node.js", icon: "fab fa-node-js" },
                    { name: "React", icon: "fab fa-react" },
                    {
                        name: "Svelte / SvelteKit",
                        icon: "fas fa-bolt",
                    },
                ],
            },
            {
                category: "Databases & DevOps",
                items: [
                    { name: "PostgreSQL", icon: "fas fa-database" },
                    {
                        name: "MySQL / MongoDB",
                        icon: "fas fa-database",
                    },
                    { name: "AWS", icon: "fab fa-aws" },
                    { name: "Docker", icon: "fab fa-docker" },
                    { name: "Git", icon: "fab fa-git-alt" },
                ],
            },
        ],
    },

    // ── Skills ────────────────────────────────────────────────
    skills: [
        {
            name: "Backend Development",
            level: 95,
            label: "Expert",
            description:
                "Building scalable microservices, REST APIs, and enterprise systems using Golang and Node.js.",
        },
        {
            name: "PHP / Laravel",
            level: 90,
            label: "Expert",
            description:
                "Developing commercial websites and web applications, serving thousands of monthly visitors.",
        },
        {
            name: "Database Design",
            level: 85,
            label: "Advanced",
            description:
                "Designing schemas and writing efficient queries in PostgreSQL, MySQL, and managing MongoDB/Redis.",
        },
        {
            name: "System Architecture",
            level: 85,
            label: "Advanced",
            description:
                "Implementing robust design patterns, clean architecture, and highly concurrent systems.",
        },
        {
            name: "Test Automation",
            level: 80,
            label: "Advanced",
            description:
                "Developing E2E UI tests with Katalon and stress testing APIs to resolve performance bottlenecks.",
        },
        {
            name: "Frontend Basics",
            level: 75,
            label: "Proficient",
            description:
                "Building client-facing apps using React, Svelte, and vanilla JS.",
        },
    ],

    // ── Projects ──────────────────────────────────────────────
    projects: [
        {
            title: "Komputer Medan",
            description:
                "Built an e-commerce marketplace for the largest laptop and PC components distributor in Medan.",
            category: "E-Commerce",
            tech: ["Golang", "PostgreSQL", "React"],
            image: "",
            gradient: "from-purple-500 to-pink-500",
            icon: "fas fa-laptop",
            liveUrl: "https://komputermedan.id",
            githubUrl: "",
        },
        {
            title: "Medan Raya",
            description:
                "Built an enterprise POS system with inventory management for building materials distributor company in medan.",
            category: "POS System",
            tech: ["Golang", "PostgreSQL", "React"],
            image: "",
            gradient: "from-purple-500 to-pink-500",
            icon: "fas fa-laptop",
            liveUrl: "",
            githubUrl: "",
        },
        {
            title: "Artech",
            description:
                "Built an e-commerce marketplace for the largest laptop and PC components distributor in Medan.",
            category: "E-Commerce",
            tech: ["Golang", "PostgreSQL", "React"],
            image: "",
            gradient: "from-purple-500 to-pink-500",
            icon: "fas fa-laptop",
            liveUrl: "http://bit.ly/ArtechApps",
            githubUrl: "",
        },
        {
            title: "Depatu Marketplace",
            description:
                "Architected and implemented a scalable microservices-based system using Golang for marketplace and retail store services.",
            category: "E-Commerce",
            tech: ["Golang", "Microservices", "Metabase"],
            image: "",
            gradient: "from-indigo-500 to-purple-600",
            icon: "fas fa-shopping-cart",
            liveUrl: "",
            githubUrl: "",
        },
        {
            title: "Mitra Bukalapak Services",
            description:
                "Maintained and enhanced high-traffic transaction services contributing to a system handling thousands of transactions per minute.",
            category: "Enterprise",
            tech: ["Golang", "Microservices", "High Availability"],
            image: "",
            gradient: "from-pink-500 to-rose-500",
            icon: "fas fa-server",
            liveUrl: "",
            githubUrl: "",
        },
        {
            title: "Terapung Float Club",
            description:
                "Developed a wellness and spa booking platform for Bali's premier floatation center, serving thousands of monthly visitors.",
            category: "Web App",
            tech: ["PHP", "Laravel"],
            image: "",
            gradient: "from-blue-400 to-cyan-500",
            icon: "fas fa-spa",
            liveUrl: "https://terapung.com",
            githubUrl: "",
        },

        {
            title: "Jawara Roti & Kue",
            description:
                "Designed and developed the online storefront for a French-Asian bakery offering freshly baked goods every day.",
            category: "E-Commerce",
            tech: ["PHP", "Laravel"],
            image: "",
            gradient: "from-orange-400 to-red-500",
            icon: "fas fa-bread-slice",
            liveUrl: "https://jawararoti.co.id",
            githubUrl: "",
        },
        {
            title: "Enterprise Solutions",
            description:
                "Architected enterprise systems for diverse clients, translating complex requirements into robust backends.",
            category: "Freelance",
            tech: ["Golang", "Svelte", "REST API"],
            image: "",
            gradient: "from-emerald-400 to-teal-500",
            icon: "fas fa-building",
            liveUrl: "",
            githubUrl: "",
        },
    ],

    // ── Experience ────────────────────────────────────────────
    experience: [
        {
            role: "Freelance Software Engineer",
            company: "Self-Employed (Medan, Indonesia)",
            date: "Dec 2021 — Present",
            description:
                "Architected and developed enterprise systems for diverse clients using Golang and Svelte. Designed secure REST APIs ensuring data integrity.",
            tags: [
                "Golang",
                "Svelte",
                "REST APIs",
                "System Architecture",
            ],
        },
        {
            role: "Software Engineer – Engineering Productivity",
            company: "Tokopedia (Jakarta, Indonesia)",
            date: "Nov 2020 — Dec 2021",
            description:
                "Developed E2E UI automation tests reducing manual effort by 40%. Engineered stress tests for APIs to resolve performance bottlenecks for millions of users.",
            tags: [
                "Test Automation",
                "Katalon",
                "Performance Testing",
                "QA",
            ],
        },
        {
            role: "Backend Engineer (Project Lead)",
            company: "Depatu (Medan, Indonesia)",
            date: "Sep 2019 — Oct 2020",
            description:
                "Led backend development for marketplace and retail services. Architected scalable microservices in Golang and integrated Metabase dashboards.",
            tags: [
                "Golang",
                "Microservices",
                "Metabase",
                "Project Lead",
            ],
        },
        {
            role: "Backend Engineer Intern",
            company: "Bukalapak (Jakarta, Indonesia)",
            date: "Jun 2019 — Aug 2019",
            description:
                "Maintained high-traffic transaction services handling thousands of transactions/min. Developed internal admin tools.",
            tags: ["Golang", "High Availability", "Transactions"],
        },
        {
            role: "Backend Developer",
            company: "Lezenda (Medan, Indonesia)",
            date: "Sep 2018 — Aug 2022",
            description:
                "Developed and launched multiple commercial websites using PHP / Laravel. Implemented technical SEO and user tracking features.",
            tags: ["PHP", "Laravel", "SEO", "Web Development"],
        },
    ],

    // ── Contact ───────────────────────────────────────────────
    contact: {
        email: "Kenichixie@gmail.com",
        phone: "+62 821 6655 8704",
        location: "Medan, Indonesia",
        availability: "Open to opportunities",
    },

    // ── Footer ────────────────────────────────────────────────
    footer: {
        text: `© ${new Date().getFullYear()} Kenichi Xie.`,
    },
};
