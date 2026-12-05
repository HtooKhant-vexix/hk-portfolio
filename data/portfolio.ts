import {
  CertificationItem,
  ExperienceItem,
  Project,
  SkillGroup,
} from "@/types/portfolio";

export const PROFILE = {
  name: "Htoo Aung Khant",
  role: "Frontend & Full-Stack Software Engineer",
  location: "Bang Na, Bangkok, Thailand",
  availability: "Open to Frontend & Full-Stack Roles in Bangkok",
  email: "htooaungkhant2003@gmail.com",
  github: "https://github.com/HtooKhant-vexix",
  linkedin: "https://www.linkedin.com/in/htooaungkhant/",
  summary:
    "Full-Stack Software Engineer and 42 Bangkok Common Core cadet building resilient Next.js & TypeScript web apps, React Native IoT/mobile systems, offline-first operational dashboards, and low-level C programs.",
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
    role: "Software Engineering Cadet (Common Core)",
    organization: "42 Bangkok — KMITL",
    location: "Bangkok, Thailand",
    period: "2026 — Present",
    highlights: [
      "Advancing through Milestone 2 (push_swap) after completing libft, ft_printf, get_next_line, and Born2beRoot.",
      "Peer-evaluated C and Unix systems engineering focused on memory safety, algorithmic complexity, and shell administration.",
    ],
  },
  {
    role: "Frontend Developer (Web & Mobile)",
    organization: "Innovatic IoT House",
    location: "Bangkok / Remote",
    period: "2025",
    highlights: [
      "Built GuideMigo, a cross-platform travel guide app in React Native, Expo, TypeScript, and Zustand with real-time search and geolocation.",
      "Engineered a Smart Home IoT mobile application integrating MQTT and Modbus serial communication for live device control.",
    ],
  },
  {
    role: "MERN-Stack Developer",
    organization: "Digital Engineering Tech",
    location: "Yangon / Remote",
    period: "2023 — 2025",
    highlights: [
      "Maintained and scaled the Realtime Fuel Management System (MERN stack), React manager dashboards, and AWS EC2 production deployments.",
      "Built React Native Android apps for Fuel Dispensers and Automatic Tank Gauge (ATG) systems using serial communication, RFID/NFC, and thermal printers.",
    ],
  },
  {
    role: "Frontend Developer",
    organization: "MMSIT (Developer Workshop)",
    location: "Yangon",
    period: "2022 — 2023",
    highlights: [
      "Partnered with backend engineers and UI/UX designers to build POS web applications, an NFT Marketplace, and analytics dashboards.",
      "Delivered reusable, responsive component libraries using React, Material UI, and Mantine UI.",
    ],
  },
  {
    role: "Frontend Developer (Internship)",
    organization: "Lyrion Innovation",
    location: "Yangon",
    period: "2022 — 2023",
    highlights: [
      "Collaborated with backend developers and UI/UX designers to create responsive web applications, dashboards, and reusable components.",
    ],
  },
  {
    role: "B.Sc. in Computer Science",
    organization: "University of the People",
    location: "Online",
    period: "In Progress",
    highlights: [
      "Coursework in data structures, algorithms, databases, and software engineering fundamentals.",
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
      "Motion",
    ],
  },
  {
    category: "Backend & Data",
    items: [
      "Node.js",
      "Express / NestJS",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Prisma",
      "MedusaJS v2",
    ],
  },
  {
    category: "Systems, IoT & Cloud",
    items: [
      "C (42 Norm)",
      "Linux",
      "MQTT & Modbus / Serial",
      "Docker",
      "AWS EC2",
      "Raspberry Pi / ESP",
      "Git / GitHub",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Information Technology Passport Examination (ITPEC)",
    issuer: "Myanmar Computer Professionals Association",
  },
  {
    title: "Special Web Design",
    issuer: "MMS One Stop IT Solution",
  },
  {
    title: "Web Development",
    issuer: "AIMT — Advanced Institute of Mechanics and Technology",
  },
  {
    title: "Web Development with HTML, CSS, JavaScript",
    issuer: "Mimo",
  },
];
