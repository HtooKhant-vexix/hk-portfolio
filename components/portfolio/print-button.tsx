"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-zinc-950"
    >
      <Printer className="h-4 w-4" />
      <span>Save as PDF</span>
    </button>
  );
}
