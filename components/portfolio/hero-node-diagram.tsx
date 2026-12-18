"use client";

import { motion, useReducedMotion } from "motion/react";
import { Cpu } from "lucide-react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";

interface HeroNodeDiagramProps {
  ready: boolean;
}

const ARCHITECTURE_NODES = [
  { id: "nextjs", label: "Next.js", sub: "App Router", x: 96, y: 36, path: "M 96 58 C 96 96, 360 72, 405 104", delay: "0s" },
  { id: "typescript", label: "TypeScript", sub: "Strict Contracts", x: 268, y: 36, path: "M 268 58 C 268 88, 385 76, 420 104", delay: "0.6s" },
  { id: "nodejs", label: "Node.js", sub: "APIs & Postgres", x: 440, y: 24, path: "M 440 46 L 440 100", delay: "1.2s" },
  { id: "c-systems", label: "C / Systems", sub: "42 Bangkok", x: 612, y: 36, path: "M 612 58 C 612 88, 495 76, 460 104", delay: "0.4s" },
  { id: "iot", label: "IoT", sub: "MQTT & Serial", x: 784, y: 36, path: "M 784 58 C 784 96, 520 72, 475 104", delay: "1s" },
] as const;

export function HeroNodeDiagram({ ready }: HeroNodeDiagramProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      data-hero-reveal=""
      initial={false}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.6,
        delay: ready && !prefersReducedMotion ? 0.28 : 0,
        ease: EDITORIAL_EASE,
      }}
      aria-label="Full-Stack architecture node diagram"
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1211]/85 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] sm:p-6"
    >
      {/* Top hairline emerald sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
      />

      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-emerald-300/85 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>System Architecture</span>
        </span>
        <span className="font-mono text-[10px] tracking-wider text-zinc-400">
          END-TO-END · 60FPS
        </span>
      </div>

      {/* Desktop & Tablet SVG Circuit Diagram */}
      <div className="relative hidden sm:block">
        <svg
          viewBox="0 0 880 164"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Nodes for Next.js, TypeScript, Node.js, C / Systems, and IoT feeding into Full-Stack core chip"
        >
          <defs>
            <linearGradient id="circuitLine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(16, 185, 129, 0.22)" />
              <stop offset="100%" stopColor="rgba(52, 211, 153, 0.55)" />
            </linearGradient>
            <linearGradient id="chipGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(16, 185, 129, 0.28)" />
              <stop offset="100%" stopColor="rgba(6, 95, 70, 0.2)" />
            </linearGradient>
          </defs>

          {/* Static connector tracks + animated stroke-dashoffset pulses */}
          {ARCHITECTURE_NODES.map((node) => (
            <g key={node.id}>
              <path
                d={node.path}
                fill="none"
                stroke="url(#circuitLine)"
                strokeWidth="1.5"
              />
              {!prefersReducedMotion && (
                <path
                  d={node.path}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="18 140"
                  style={{ animationDelay: node.delay }}
                  className="animate-circuit-pulse opacity-85"
                />
              )}
            </g>
          ))}

          {/* Source nodes */}
          {ARCHITECTURE_NODES.map((node) => (
            <g key={node.id} transform={`translate(${node.x - 64}, ${node.y - 20})`}>
              <rect
                width="128"
                height="40"
                rx="10"
                fill="#090d0c"
                stroke="rgba(52, 211, 153, 0.3)"
                strokeWidth="1"
              />
              <circle cx="14" cy="20" r="3" fill="#10b981" />
              <text
                x="25"
                y="18"
                fill="#fafafa"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="var(--font-mono)"
              >
                {node.label}
              </text>
              <text
                x="25"
                y="31"
                fill="#94a39e"
                fontSize="9"
                fontFamily="var(--font-mono)"
              >
                {node.sub}
              </text>
            </g>
          ))}

          {/* Central FULL-STACK Core Chip */}
          <g transform="translate(340, 102)">
            <rect
              width="200"
              height="48"
              rx="14"
              fill="url(#chipGlow)"
              stroke="rgba(52, 211, 153, 0.65)"
              strokeWidth="1.5"
            />
            <rect
              x="4"
              y="4"
              width="192"
              height="40"
              rx="11"
              fill="#090d0c"
              stroke="rgba(16, 185, 129, 0.25)"
              strokeWidth="1"
            />
            <circle cx="24" cy="24" r="4" fill="#34d399" />
            <text
              x="38"
              y="22"
              fill="#ecfdf5"
              fontSize="12"
              fontWeight="700"
              letterSpacing="0.14em"
              fontFamily="var(--font-mono)"
            >
              FULL-STACK
            </text>
            <text
              x="38"
              y="35"
              fill="#6ee7b7"
              fontSize="9"
              letterSpacing="0.08em"
              fontFamily="var(--font-mono)"
            >
              CORE · PRODUCTION
            </text>
          </g>
        </svg>
      </div>

      {/* Compact Mobile Architecture Layout */}
      <div className="space-y-3 sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          {ARCHITECTURE_NODES.map((node) => (
            <div
              key={node.id}
              className="flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-[#090d0c] px-2.5 py-2"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <div className="min-w-0">
                <div className="truncate font-mono text-[11px] font-semibold text-white">
                  {node.label}
                </div>
                <div className="truncate font-mono text-[9px] text-zinc-400">{node.sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-950/40 px-4 py-2.5">
          <Cpu className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-xs font-bold tracking-[0.16em] text-emerald-200 uppercase">
            FULL-STACK CORE
          </span>
        </div>
      </div>
    </motion.div>
  );
}
