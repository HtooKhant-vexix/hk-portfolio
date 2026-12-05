"use client";

import { Cpu, Globe, Layers, PackageCheck, ShieldCheck, Smartphone, Wifi } from "lucide-react";
import Image from "next/image";
import { useId } from "react";
import type { Project } from "@/types/portfolio";

interface ProjectPreviewProps {
  project: Project;
  sizes: string;
  interactiveHover?: boolean;
}

function FmsShowcaseVisual({ interactiveHover }: { interactiveHover: boolean }) {
  const waveGradId = useId();
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#070b0a] p-4 ${
        interactiveHover ? "transition-transform duration-500 ease-out group-hover:scale-[1.04]" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(16,185,129,0.24),transparent_60%),radial-gradient(circle_at_80%_75%,rgba(20,184,166,0.16),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:28px_28px] opacity-40"
      />

      <div className="relative flex w-full max-w-[340px] items-end justify-between gap-3">
        {/* Forecourt Manager Web Dashboard */}
        <div className="flex-1 rounded-xl border border-emerald-500/30 bg-[#0c1210]/92 p-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)] backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5 font-mono text-[9px] text-emerald-300">
              <Cpu className="h-3 w-3 text-emerald-400" />
              <span>FORECOURT OS</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[8px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              20+ SITES
            </span>
          </div>

          <svg viewBox="0 0 180 46" className="mt-2.5 h-10 w-full overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id={waveGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M2 36 C 24 30, 42 18, 66 22 C 92 27, 114 8, 140 14 C 156 18, 168 10, 178 6 L 178 44 L 2 44 Z"
              fill={`url(#${waveGradId})`}
            />
            <path
              d="M2 36 C 24 30, 42 18, 66 22 C 92 27, 114 8, 140 14 C 156 18, 168 10, 178 6"
              fill="none"
              stroke="#34d399"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="140" cy="14" r="3" fill="#6ee7b7" />
          </svg>

          <div className="mt-2 grid grid-cols-3 gap-1.5 font-mono text-[8px] text-zinc-400">
            <div className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-1">
              <div className="text-emerald-300">ATG</div>
              <div>84%</div>
            </div>
            <div className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-1">
              <div className="text-emerald-300">SYNC</div>
              <div>OK</div>
            </div>
            <div className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-1">
              <div className="text-emerald-300">EC2</div>
              <div>99.9%</div>
            </div>
          </div>
        </div>

        {/* Rugged Forecourt Android Dispenser Terminal */}
        <div className="w-[92px] shrink-0 rounded-2xl border border-emerald-400/35 bg-[#0a0f0e]/95 p-2.5 shadow-[0_20px_42px_-12px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between text-[8px] font-mono text-zinc-400">
            <Smartphone className="h-2.5 w-2.5 text-emerald-400" />
            <span>POS</span>
          </div>
          <div className="my-2.5 flex justify-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-emerald-400/80 bg-emerald-500/10 font-mono text-[9px] font-semibold text-emerald-300">
              SERIAL
            </div>
          </div>
          <div className="space-y-1 font-mono text-[8px] text-zinc-300">
            <div className="flex items-center justify-between rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-200">
              <ShieldCheck className="h-2.5 w-2.5" />
              <span>RFID</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommerceShowcaseVisual({ interactiveHover }: { interactiveHover: boolean }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#070a09] p-4 ${
        interactiveHover ? "transition-transform duration-500 ease-out group-hover:scale-[1.04]" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_32%,rgba(16,185,129,0.24),transparent_58%),radial-gradient(circle_at_24%_76%,rgba(5,150,105,0.18),transparent_55%)]"
      />

      <div className="relative w-full max-w-[335px] space-y-2.5">
        {/* Storefront App Router Browser Card */}
        <div className="rounded-xl border border-white/12 bg-[#0d1211]/92 p-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)] backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono text-[9px] text-emerald-300">MEDUSA V2 · NEXT.JS</span>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <div className="col-span-2 rounded-lg border border-emerald-500/25 bg-gradient-to-br from-emerald-500/15 to-transparent p-2">
              <div className="flex items-center gap-1.5 font-mono text-[8px] text-emerald-300">
                <Globe className="h-2.5 w-2.5" />
                <span>CROSS-BORDER</span>
              </div>
              <div className="mt-2 h-2 w-4/5 rounded-full bg-white/80" />
              <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-zinc-500/70" />
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2 font-mono text-[8px]">
              <Layers className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-300">REDIS</span>
            </div>
          </div>
        </div>

        {/* Fulfillment State Machine Strip */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-[#0b100f]/95 px-3 py-2 font-mono text-[8px] text-zinc-200 shadow-lg">
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <Wifi className="h-2.5 w-2.5" />
            PREORDER
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-emerald-400/70 to-emerald-400/20" />
          <span className="text-zinc-400">CARGO</span>
          <span className="h-px flex-1 bg-white/15" />
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <PackageCheck className="h-2.5 w-2.5" />
            FULFILLED
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({
  project,
  sizes,
  interactiveHover = false,
}: ProjectPreviewProps) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        quality={90}
        sizes={sizes}
        className={`object-cover object-center ${
          interactiveHover ? "transition-transform duration-500 ease-out group-hover:scale-[1.05]" : ""
        }`}
      />
    );
  }

  if (project.id === "fms-central") {
    return <FmsShowcaseVisual interactiveHover={interactiveHover} />;
  }

  return <CommerceShowcaseVisual interactiveHover={interactiveHover} />;
}
