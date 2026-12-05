import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  Project,
  SkillGroup,
} from "@/types/portfolio";

export const PROFILE = {
  name: "Htoo Aung Khant",
  role: "Full-Stack Software Developer",
  location: "Bang Na, Bangkok, Thailand",
  availability: "Open to Full-Stack Developer Roles · Worldwide & Remote",
  email: "htooaungkhant2003@gmail.com",
  github: "https://github.com/HtooKhant-vexix",
  linkedin: "https://www.linkedin.com/in/htooaungkhant/",
  summary:
    "Full-Stack Software Developer and 42 Bangkok Common Core cadet building end-to-end Next.js & TypeScript web platforms, scalable Node.js/PostgreSQL APIs, React Native IoT/mobile apps, and low-level C systems.",
};

export const PROJECTS: Project[] = [
  {
    id: "fms-central",
    title: "Fuel Station Management System & Forecourt Apps",
    tagline:
      "Multi-branch MERN/PostgreSQL forecourt platform with React Native Android dispenser and tank-gauge apps.",
    category: "Full-Stack",
    featured: true,
    metrics: [
      "20+ Production Stations",
      "10-Branch Enterprise Rollout (Kyawsan)",
      "Serial, RFID/NFC & Thermal Printer",
    ],
    stack: [
      "React",
      "React Native",
      "Next.js",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "AWS EC2",
    ],
    overview:
      "End-to-end fuel retail operations platform maintained and expanded at Digital Engineering Tech across 20+ active stations—including a 10-station centralized network for Kyawsan. Combines a Figma-designed web manager dashboard, React Native Android forecourt apps, and cloud hosting on AWS EC2.",
    architecture: [
      "Fuel Dispenser Android App (React Native): Direct serial communication with fuel dispensers for preset fueling, permit authorization, live filling control, thermal receipt printing, and RFID/NFC operator access.",
      "Automatic Tank Gauge (ATG) Android App (React Native): Polls ATG sensors over serial communication to visualize real-time tank levels, fuel temperature, and manual reconciliation entries.",
      "Local-First Station Sync & Manager Dashboard: Queues shift ledgers during rural ISP dropouts and reconciles idempotently with central dashboards hosted on AWS EC2.",
    ],
    challenges:
      "Maintaining deterministic serial hardware communication and preventing duplicate ledger entries when unreliable rural internet connections dropped mid-shift.",
  },
  {
    id: "smart-home-iot",
    title: "Smart Home IoT & Edge Control Mobile App",
    tagline:
      "Cross-platform React Native & Expo application controlling hardware devices via MQTT and Modbus serial protocols.",
    category: "Mobile & IoT",
    featured: true,
    image: "/images/projects/smart-home-iot.jpg",
    metrics: [
      "MQTT + Modbus Serial",
      "Real-Time Device Telemetry",
      "Zustand Global State",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Zustand",
      "MQTT",
      "Modbus / Serial",
    ],
    overview:
      "Cross-platform smart home control application built at Innovatic IoT House, enabling users to monitor sensor states and dispatch real-time commands to edge microcontrollers and industrial relays.",
    architecture: [
      "Hybrid Hardware Transport: Combines Mosquitto MQTT messaging with serial/Modbus protocol adapters for reliable bidirectional hardware control.",
      "Predictable Client State: Uses Zustand stores and TypeScript contracts to batch high-frequency sensor updates without dropping UI frame rates.",
    ],
    challenges:
      "Coordinating asynchronous MQTT state updates with serial/Modbus device acknowledgements so UI switches always reflect true hardware state.",
  },
  {
    id: "guidemigo-mobile",
    title: "GuideMigo — Mobile Travel Guide Application",
    tagline:
      "Location-aware cross-platform travel companion built with React Native, Expo, and TypeScript.",
    category: "Mobile & IoT",
    image: "/images/projects/guidemigo-mobile.jpg",
    metrics: [
      "Location-Based Services",
      "Real-Time Search",
      "React Native + Expo",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "REST APIs"],
    overview:
      "Scalable cross-platform mobile travel guide built at Innovatic IoT House with real-time destination search, geolocation discovery, and secure user authentication.",
    architecture: [
      "Modular Expo Architecture: Integrated native location services, secure auth flows, and responsive reusable UI primitives across iOS and Android.",
      "Fast Search & Filtering: Debounced real-time search paired with Zustand state caching for smooth navigation across place details.",
    ],
    challenges:
      "Keeping map/location queries responsive on mid-range mobile hardware while handling intermittent mobile network conditions.",
  },
  {
    id: "cms-ecommerce-medusa",
    title: "Headless Cross-Border Commerce Platform",
    tagline:
      "Modular MedusaJS v2 backend paired with a server-rendered Next.js App Router storefront.",
    category: "Full-Stack",
    featured: true,
    metrics: [
      "MedusaJS v2 Architecture",
      "Sub-Second Cached Catalog",
      "Custom Preorder State Machine",
    ],
    stack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "MedusaJS v2",
      "PostgreSQL",
      "Redis",
      "Tailwind CSS",
    ],
    overview:
      "Full-stack headless commerce engine built to handle cross-border preorder sourcing, multi-currency pricing, and staged fulfillment workflows without monolithic platform lock-in.",
    architecture: [
      "Decoupled App Router Storefront: Leverages React Server Components and incremental cache invalidation to serve product catalogs and variant pricing with minimal client JavaScript.",
      "Custom MedusaJS v2 Workflows: Extends core order modules to track deposit payments, international cargo forwarding batches, and customer delivery milestones.",
      "Redis Session & Cart Layer: Offloads high-frequency cart mutations and inventory reservations to Redis to keep checkout latency low under concurrent traffic.",
    ],
    challenges:
      "Adapting standard instant-fulfillment e-commerce schemas to support split-payment preorders and multi-leg cross-border logistics tracking.",
  },
  {
    id: "42-core-systems",
    title: "42 Bangkok Unix & C Systems Suite",
    tagline:
      "Algorithmic stack sorting and POSIX-compliant standard library implementations in strict C.",
    category: "Systems & C",
    featured: true,
    image: "/images/projects/42-core-systems.jpg",
    metrics: [
      "Zero Memory Leaks (Valgrind)",
      "42 Norm Compliant",
      "Milestone 2 Cadet (Batch #9)",
    ],
    stack: ["C", "Linux (Ubuntu/Debian)", "Make", "Git", "GDB", "Valgrind"],
    overview:
      "Core systems engineering projects built from scratch without external libraries as part of the 42 Bangkok Common Core curriculum at KMITL, covering push_swap, get_next_line, ft_printf, and libft.",
    architecture: [
      "push_swap: Dual-stack integer sorting engine using cost-based greedy move calculation and LIS partitioning to sort 500 random integers well below maximum instruction thresholds.",
      "get_next_line: Static-buffer file descriptor reader handling arbitrary BUFFER_SIZE values and concurrent multi-FD streams without data loss.",
      "ft_printf & libft: Reimplementation of variadic C formatted I/O and 40+ libc memory, string, and linked-list primitives.",
    ],
    challenges:
      "Designing deterministic error-cleanup paths across nested heap allocations under strict 42 Norm constraints (25 lines per function, 5 functions per file) with zero leaks.",
  },
  {
    id: "arbitrage-signal-engine",
    title: "Automated Funding Rate & Signal Pipeline",
    tagline:
      "Event-driven crypto market telemetry and webhook execution workflow.",
    category: "Web3 & Automation",
    image: "/images/projects/arbitrage-signal-engine.jpg",
    metrics: [
      "Multi-Exchange CCXT Feeds",
      "Automated Alert Routing",
      "Pine Script v5",
    ],
    stack: ["Node.js", "TypeScript", "CCXT", "n8n", "Pine Script v5"],
    overview:
      "Automated quantitative monitoring pipeline tracking perpetual futures funding differentials and technical market structure shifts across major exchanges.",
    architecture: [
      "CCXT Polling Worker: Monitors perpetual funding rates and bid-ask spreads with exponential backoff and exchange rate-limit normalization.",
      "Webhook Signal Orchestration: Parses TradingView Pine Script v5 alerts in n8n to validate multi-timeframe confluence before publishing structured market briefs.",
    ],
    challenges:
      "Eliminating duplicate webhook triggers and handling exchange API timeouts gracefully without missing funding settlement windows.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Developer (Web, Mobile & IoT)",
    organization: "Innovatic IoT House Co., Ltd.",
    location: "Bang Na, Bangkok · On-site",
    period: "Feb 2025 — Feb 2026",
    highlights: [
      "Engineered GuideMigo, a cross-platform mobile application with React Native, Expo, TypeScript, Zustand, REST APIs, and real-time geolocation search.",
      "Built an end-to-end Smart Home IoT control app integrating MQTT, Modbus serial, ESP32, and Raspberry Pi edge telemetry.",
    ],
  },
  {
    role: "Full-Stack Software Developer (MERN / PostgreSQL)",
    organization: "Digital Engineering Tech Ltd.",
    location: "Naypyidaw, Myanmar · On-site",
    period: "Nov 2023 — Feb 2025",
    highlights: [
      "Architected and scaled the Realtime Fuel Management System across 20+ stations using Node.js, MongoDB, PostgreSQL, React dashboards, WebSockets, and AWS EC2.",
      "Built rugged React Native Android forecourt applications for Fuel Dispensers and Automatic Tank Gauges (ATG) with serial I/O, RFID/NFC, and thermal receipt printing.",
    ],
  },
  {
    role: "Full-Stack & Frontend Developer",
    organization: "MMSIT (Developer Workshop)",
    location: "Yangon, Myanmar",
    period: "2022 — 2023",
    highlights: [
      "Collaborated on full-stack POS web applications, API-driven analytics dashboards, and an NFT Marketplace in React and Redux Toolkit.",
      "Built modular, accessible frontend systems backed by REST APIs using TypeScript, Material UI, and Mantine UI.",
    ],
  },
  {
    role: "Full-Stack Web Developer",
    organization: "Lyrion Innovation",
    location: "Yangon, Myanmar",
    period: "Mar 2022 — May 2022",
    highlights: [
      "Built responsive e-commerce storefronts, admin dashboards, and PHP/MySQL backend integrations alongside product and backend teams.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    program: "Software Engineering Cadet (Common Core)",
    institution: "42 Bangkok — KMITL",
    location: "Bangkok, Thailand",
    period: "Jul 2026 — Present",
    highlights: [
      "Advancing through Milestone 2 (push_swap) after completing libft, ft_printf, get_next_line, and Born2beRoot.",
      "Peer-evaluated C and Unix systems engineering focused on memory safety, algorithmic complexity, and shell administration.",
    ],
  },
  {
    program: "B.Sc. in Computer Science",
    institution: "University of the People",
    location: "Online",
    period: "Nov 2024 — Present",
    highlights: [
      "Undergraduate coursework in data structures, algorithms, databases, and software engineering fundamentals.",
    ],
  },
  {
    program: "Special Web Design",
    institution: "MMS One Stop IT Solution",
    location: "Yangon, Myanmar",
    period: "2022 — 2023",
    highlights: [
      "Intensive modern frontend architecture training covering React.js, Redux Toolkit (RTK), ES6, Tailwind CSS, and DigitalOcean deployment.",
    ],
  },
  {
    program: "Web Development",
    institution: "AIMT — Advanced Institute of Mechanics & Technology",
    location: "Yangon, Myanmar",
    period: "2021 — 2022",
    highlights: [
      "Core full-stack web engineering fundamentals across JavaScript, Node.js/Express, React.js, PHP, MySQL, and Apache.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend & Mobile",
    items: [
      "Next.js (App Router)",
      "React 19",
      "React Native / Expo",
      "TypeScript",
      "Tailwind CSS v4",
      "Zustand / Redux Toolkit",
      "Motion / Framer",
      "Figma",
    ],
  },
  {
    category: "Backend & Data",
    items: [
      "Node.js",
      "Express / NestJS",
      "PostgreSQL",
      "MongoDB",
      "GraphQL / Apollo",
      "WebSockets / REST",
      "Redis",
      "Prisma",
      "MedusaJS v2",
    ],
  },
  {
    category: "Systems, IoT & Cloud",
    items: [
      "C (42 Norm)",
      "Python",
      "Linux (TCP/IP)",
      "MQTT & Modbus / Serial",
      "ESP32 / Raspberry Pi",
      "Docker",
      "AWS EC2 / DigitalOcean",
      "Git / GitHub",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "IBM Full Stack Software Developer",
    issuer: "IBM (Coursera)",
    issued: "Jun 2026",
    credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/ZKNEJUCCHJIQ",
  },
  {
    title: "Python AI Development",
    issuer: "Mimo",
    issued: "Dec 2024",
    credentialUrl: "https://www.virtualbadge.io/certificate-validator?credential=927d51a2-8148-4afb-95eb-e240785418c2",
  },
  {
    title: "Information Technology Passport Examination (ITPEC)",
    issuer: "Myanmar Computer Federation (MCF)",
    issued: "Dec 2023",
  },
  {
    title: "Special Web Design",
    issuer: "MMS One Stop IT Solution",
    issued: "Dec 2022",
  },
  {
    title: "Web Development",
    issuer: "AIMT — Yangon",
    issued: "May 2022",
  },
  {
    title: "Web Development with HTML, CSS, JavaScript",
    issuer: "Mimo",
    issued: "Apr 2022",
  },
];
