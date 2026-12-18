"use client";

import { Cpu, Database, Globe } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";

const CAPABILITY_DOMAINS = [
  {
    title: "Web & Mobile Engineering",
    icon: Globe,
    summary: "End-to-end interfaces designed for clarity, responsiveness, and offline resilience.",
    points: [
      "Next.js App Router, React 19 & TypeScript",
      "Cross-platform React Native & Expo apps",
      "Deterministic Zustand & RTK state flows",
    ],
  },
  {
    title: "APIs & Real-Time Data",
    icon: Database,
    summary: "Idempotent backends and live telemetry pipelines built to handle network drops.",
    points: [
      "Node.js, NestJS, PostgreSQL & MongoDB",
      "WebSockets, Redis caching & REST/GraphQL",
      "AWS EC2 & DigitalOcean production ops",
    ],
  },
  {
    title: "Embedded IoT & C Systems",
    icon: Cpu,
    summary: "Low-level hardware communication and systems rigor from 42 Bangkok.",
    points: [
      "MQTT, Modbus, RS-232 serial & RFID/NFC",
      "ESP32, Raspberry Pi & thermal POS I/O",
      "Memory-safe C algorithms (42 Common Core)",
    ],
  },
] as const;

export function CapabilitiesGrid() {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
      {CAPABILITY_DOMAINS.map((domain, idx) => {
        const Icon = domain.icon;
        return (
          <FadeIn
            key={domain.title}
            delay={idx * 0.06}
            className="flex h-full flex-col justify-between bg-surface p-6 transition-colors hover:bg-surface-hover/55"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-600/20 bg-emerald-500/10 text-accent-fg">
                <Icon className="h-4 w-4" />
              </div>

              <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-ink">
                {domain.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{domain.summary}</p>
            </div>

            <ul className="mt-5 space-y-2 border-t border-border/80 pt-4 text-xs text-ink-muted">
              {domain.points.map((point) => (
                <li key={point} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        );
      })}
    </div>
  );
}
