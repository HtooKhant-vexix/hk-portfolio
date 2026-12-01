import { ExperienceItem, Project, SkillGroup } from "@/types/portfolio";

export const PROFILE = {
  name: "Htoo Aung Khant",
  role: "Frontend & Full-Stack Software Engineer",
  location: "Pathum Thani / Bangkok, Thailand",
  availability: "Open to Frontend & Full-Stack Roles in Bangkok",
  email: "hello@htooaungkhant.dev",
  github: "https://github.com/htooaungkhant",
  linkedin: "https://linkedin.com/in/htooaungkhant",
  summary:
    "Full-Stack Software Engineer and 42 Bangkok Common Core cadet building resilient Next.js & TypeScript web applications, offline-first operational dashboards, and low-level C systems.",
};

export const PROJECTS: Project[] = [
  {
    id: "fms-central",
    title: "Fuel Station Management System (FMS)",
    tagline: "Multi-branch forecourt POS, tank telemetry, and centralized executive reporting.",
    category: "Full-Stack",
    featured: true,
    metrics: [
      "20+ Production Stations",
      "10-Branch Enterprise Rollout (Kyawsan)",
      "Zero-Downtime Offline Kiosk",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"],
    overview:
      "End-to-end fuel retail operations platform deployed across more than 20 active fuel stations in Myanmar—including a 10-station centralized network for Kyawsan. Combines a local-network station kiosk app with a multi-branch management dashboard.",
    architecture: [
      "Local-First Station Kiosk: Runs on station LAN hardware with local persistence so pump sales, nozzle meter readings, and shift handovers continue uninterrupted during ISP blackouts.",
      "Idempotent Sync Engine: Queues local shift ledgers and reconciles transactions with the central PostgreSQL cluster using deterministic event IDs once connectivity resumes.",
      "Centralized Multi-Branch Dashboard: Aggregates live fuel volume, dispenser variance, credit customer balances, and branch P&L across 10+ locations in a single Next.js interface.",
      "Granular RBAC & Audit Logs: Enforces strict permission boundaries between forecourt cashiers, station supervisors, and corporate auditors with immutable shift-close snapshots.",
    ],
    challenges:
      "Preventing duplicate ledger entries and inventory drift when unreliable rural internet connections dropped mid-sync—solved via idempotent transaction batching and two-phase shift reconciliation.",
  },
  {
    id: "cms-ecommerce-medusa",
    title: "Headless Cross-Border Commerce Platform",
    tagline: "Modular MedusaJS v2 backend paired with a server-rendered Next.js App Router storefront.",
    category: "Full-Stack",
    featured: true,
    metrics: [
      "MedusaJS v2 Architecture",
      "Sub-Second Cached Catalog",
      "Custom Preorder State Machine",
    ],
    stack: ["Next.js", "React 19", "TypeScript", "MedusaJS v2", "PostgreSQL", "Redis", "Tailwind CSS"],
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
    tagline: "Algorithmic stack sorting and POSIX-compliant standard library implementations in strict C.",
    category: "Systems & C",
    featured: true,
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
    id: "iot-telemetry-ui",
    title: "Industrial IoT Monitoring & Edge Control UI",
    tagline: "Real-time sensor visualization and MQTT device management interface.",
    category: "Full-Stack",
    metrics: ["Sub-Second Telemetry", "MQTT / WebSocket Bridge", "Dockerized Edge Stack"],
    stack: ["React", "TypeScript", "Node.js", "InfluxDB", "MQTT", "Docker"],
    overview:
      "Frontend telemetry interfaces and local automation dashboards developed for industrial IoT deployments and edge microcontroller networks.",
    architecture: [
      "Real-Time Stream Ingestion: Subscribes to Mosquitto MQTT topics bridged over WebSockets to render live device states and threshold alerts without UI jank.",
      "Time-Series Diagnostics: Queries InfluxDB downsampled buckets to display historical sensor trends across configurable 1h, 24h, and 7d windows.",
    ],
    challenges:
      "Throttling high-frequency sensor bursts on the client side using batched state updates so browser frame rates remain locked at 60fps.",
  },
  {
    id: "arbitrage-signal-engine",
    title: "Automated Funding Rate & Signal Pipeline",
    tagline: "Event-driven crypto market telemetry and webhook execution workflow.",
    category: "Web3 & Automation",
    metrics: ["Multi-Exchange CCXT Feeds", "Automated Alert Routing", "Pine Script v5"],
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
    role: "Frontend Developer (R&D Department)",
    organization: "Digital Engineering Tech",
    location: "Yangon / Remote",
    period: "Previous",
    highlights: [
      "Built responsive web interfaces and telemetry dashboards for Internet of Things (IoT) systems.",
      "Collaborated with embedded and backend engineers to visualize real-time sensor streams.",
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
    category: "Frontend & UI",
    items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "Motion", "shadcn/ui"],
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "PostgreSQL", "MySQL", "Redis", "MedusaJS v2", "REST APIs"],
  },
  {
    category: "Systems & DevOps",
    items: ["C", "Linux (Ubuntu/Debian)", "Docker", "Git / GitHub", "n8n", "Bash"],
  },
];
