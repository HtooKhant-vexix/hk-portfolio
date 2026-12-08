import {
  ArchiveProject,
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
    date: "Nov 2023 — Feb 2025",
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
    access: "internal",
    confidentialNote:
      "Built for Digital Engineering Tech Ltd. — internal proprietary repository and private forecourt station deployment; public source code and live demo are unavailable.",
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
    date: "Feb 2025 — Feb 2026",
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
    access: "internal",
    confidentialNote:
      "Built at Innovatic IoT House Co., Ltd. — internal proprietary source code paired with private edge hardware; public repository and live web demo are unavailable.",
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
    date: "Feb 2025 — Feb 2026",
    image: "/images/projects/guidemigo-mobile.jpg",
    metrics: [
      "Location-Based Services",
      "Real-Time Search",
      "React Native + Expo",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "REST APIs"],
    access: "internal",
    confidentialNote:
      "Built at Innovatic IoT House Co., Ltd. — internal commercial repository and private backend API; public source code and live demo are unavailable.",
    overview:
      "Scalable cross-platform mobile travel guide built at Innovatic IoT House with real-time destination search, geolocation discovery, and secure user authentication.",
    architecture: [
      "Modular Expo Architecture: Integrated native location services, secure auth flows, and responsive reusable UI primitives across iOS and Android.",
      "Fast Search & Filtering: Debounced real-time search paired with Zustand state caching for smooth navigation across place details.",
    ],
    challenges:
      "Keeping map/location queries responsive on mid-range mobile hardware while handling intermittent mobile network conditions.",
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: "trust-net-solutions",
    title: "Trust Net Solutions Co., Ltd.",
    category: "Web UI",
    date: "2026",
    badges: ["Front-end", "Corporate"],
    context: "Enterprise Website",
    summary:
      "Corporate IT system integration, network infrastructure, and cybersecurity platform showcasing 8 enterprise solutions, lifecycle support stages, and company profile.",
    image: "/images/projects/archive/trust-net-solutions.png",
    liveUrl: "https://trust-net-solutions-nine.vercel.app/",
    tags: ["Enterprise IT", "Hybrid Cloud & Security", "Managed Services", "Responsive UI"],
  },
  {
    id: "pos-system",
    title: "POS System",
    category: "App & API",
    date: "2023",
    badges: ["Front-end", "API"],
    context: "MMSIT Team Project",
    summary:
      "A POS website that streamlines sales operations by managing inventory, creating receipts, and analyzing sales data.",
    image: "/images/projects/archive/pos-system.png",
    liveUrl: "https://teamf-pos.netlify.app/",
    repoUrl: "https://github.com/HeinZarNe/workshop-pos",
    tags: ["Inventory Management", "Receipt Builder", "Sales Analytics"],
  },
  {
    id: "nft-marketplace",
    title: "NFT Marketplace",
    category: "Web UI",
    date: "2023",
    badges: ["Front-end"],
    context: "Team Collaboration",
    summary:
      "Buy and sell digital art NFT collections with collection showcases, wallet-connect onboarding, and dApp creation flows.",
    image: "/images/projects/archive/nft-marketplace.png",
    liveUrl: "https://nft-market-cyan.vercel.app/",
    repoUrl: "https://github.com/liansun96/NFT-Marketplace-Team",
    tags: ["Digital Art Storefront", "Collection Explorer", "Responsive UI"],
  },
  {
    id: "portfolio-v1",
    title: "Developer Portfolio (2023 Edition)",
    category: "Web UI",
    date: "2023",
    badges: ["Front-end"],
    context: "Personal Archive",
    summary:
      "My first React frontend developer portfolio featuring an interactive project showcase carousel, skills matrix, timeline, and direct contact workflow.",
    image: "/images/projects/archive/portfolio-v1.png",
    liveUrl: "https://portfolio-brige-two-20.vercel.app/",
    tags: ["React.js", "Redux", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "nft-market-dashboard",
    title: "NFT-Market Dashboard",
    category: "Dashboards",
    date: "2023",
    badges: ["Front-end"],
    context: "Team Collaboration",
    summary:
      "Admin dashboard built for customizing, monitoring, and managing marketplace assets, visitors, and trending actions.",
    image: "/images/projects/archive/nft-dashboard.png",
    liveUrl: "https://nft-marketplace-dashboard-red.vercel.app/",
    repoUrl: "https://github.com/liansun96/NFT-Marketplace-Dashboard",
    tags: ["Admin Console", "Activity Metrics", "Asset Management"],
  },
  {
    id: "dashly-dashboard",
    title: "Dashly Dashboard",
    category: "Dashboards",
    date: "2023",
    badges: ["Front-end"],
    context: "Team Collaboration",
    summary:
      "Intuitive e-commerce admin dashboard to manage products, track orders, and surface customer insights for data-driven decisions.",
    image: "/images/projects/archive/dashly-dashboard.png",
    liveUrl: "https://dashly-dashboad.vercel.app/",
    repoUrl: "https://github.com/chanmyae-aung/dashly-dashboard-team-i",
    tags: ["E-Commerce Admin", "Orders & Products", "Revenue Overview"],
  },
  {
    id: "api-mini-pj",
    title: "Api Mini Pj",
    category: "App & API",
    date: "2023",
    badges: ["Front-end", "API"],
    context: "Personal Build",
    summary:
      "CRUD practice web application featuring live REST API integration, catalog filtering, and predictable state management with Redux Toolkit.",
    image: "/images/projects/archive/api-mini-pj.png",
    liveUrl: "https://rtk-pra.vercel.app/",
    repoUrl: "https://github.com/HtooKhant-vexix/rtk-pra",
    tags: ["Redux Toolkit", "CRUD Workflows", "REST API"],
  },
  {
    id: "foodie",
    title: "Foodie",
    category: "Web UI",
    date: "2023",
    badges: ["Front-end"],
    context: "Personal Build",
    summary:
      "Responsive restaurant and culinary showcase website crafted with HTML, CSS, JavaScript, Bootstrap, and Wow.js scroll animations.",
    image: "/images/projects/archive/foodie.png",
    liveUrl: "https://lambent-halva-987309.netlify.app/",
    repoUrl: "https://github.com/HtooKhant-vexix/Foodie.git",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "Wow.js"],
  },
  {
    id: "bookmark",
    title: "Bookmark",
    category: "Web UI",
    date: "2023",
    badges: ["Front-end"],
    context: "Personal Build",
    summary:
      "A clean and simple interface to organize favourite websites and launch bookmarked links quickly from an intuitive browser layout.",
    image: "/images/projects/archive/bookmark.png",
    liveUrl: "https://6504b4a425bea321149fd34e--bright-faun-75d155.netlify.app/",
    repoUrl: "https://github.com/HtooKhant-vexix/Bookmark",
    tags: ["Landing Page", "Tabbed Features", "Responsive UI"],
  },
  {
    id: "contact-clone",
    title: "Contact Clone",
    category: "App & API",
    date: "2023",
    badges: ["Front-end", "API"],
    context: "Team Collaboration",
    summary:
      "Google Contacts web clone — an online address book interface supporting contact CRUD workflows, search, and backend API synchronization.",
    image: "/images/projects/archive/contact-clone.png",
    liveUrl: "https://contact-app-clone-b485.vercel.app/",
    repoUrl: "https://github.com/Hk-Ko/contact-app-clone",
    tags: ["Address Book", "Search & Labels", "API Sync"],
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
    role: "Frontend Developer",
    organization: "MMSIT (Developer Workshop)",
    location: "Yangon, Myanmar",
    period: "2022 — 2023",
    highlights: [
      "Built POS web applications, API-driven analytics dashboards, and an NFT Marketplace in React and Redux Toolkit alongside backend engineers.",
      "Delivered modular, accessible UI component systems backed by REST APIs using TypeScript, Material UI, and Mantine UI.",
    ],
  },
  {
    role: "Frontend Web Developer",
    organization: "Lyrion Innovation",
    location: "Yangon, Myanmar",
    period: "Mar 2022 — May 2022",
    highlights: [
      "Built responsive e-commerce storefronts, admin dashboards, and PHP/MySQL integrations alongside product and backend teams.",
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
    program: "Frontend & Web Development",
    institution: "AIMT — Advanced Institute of Mechanics & Technology",
    location: "Yangon, Myanmar",
    period: "2021 — 2022",
    highlights: [
      "Frontend & web engineering foundations covering JavaScript, React.js, Bootstrap, PHP, MySQL, and Apache.",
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
