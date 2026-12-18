"use client";

import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import { Code2, FileText, FolderGit2, GraduationCap, Mail, Terminal, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useLenisScroll } from "@/components/motion/smooth-scroll";
import { ARCHIVE_PROJECTS, PROFILE, PROJECTS } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (project: Project) => void;
  onOpenArchive?: () => void;
  onNavigate?: () => void;
}

export function CommandMenu({
  open,
  onOpenChange,
  onSelectProject,
  onOpenArchive,
  onNavigate,
}: CommandMenuProps) {
  const router = useRouter();
  const { scrollTo } = useLenisScroll();
  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        onOpenChange(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [open, onOpenChange]);

  function navigateTo(hash: string) {
    onOpenChange(false);
    onNavigate?.();
    requestAnimationFrame(() => {
      scrollTo(hash);
    });
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-60 flex items-start justify-center bg-black/50 px-4 pt-24 backdrop-blur-xs dark:bg-black/70"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", duration: 0.25, bounce: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
          >
            <Command className="w-full">
              <div className="flex items-center border-b border-border px-4">
                <Terminal className="mr-2.5 h-4 w-4 text-accent" />
                <Command.Input
                  autoFocus
                  placeholder="Jump to section or open case study..."
                  className="h-12 w-full bg-transparent text-sm text-ink placeholder:text-ink-subtle focus:outline-hidden"
                />
              </div>

              <Command.List data-lenis-prevent className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-sm text-ink-subtle">
                  No matching commands.
                </Command.Empty>

                <Command.Group heading="Navigation" className="px-2 py-1.5 text-xs font-medium text-ink-subtle">
                  <Command.Item
                    onSelect={() => navigateTo("#projects")}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink aria-selected:bg-surface-hover dark:aria-selected:bg-zinc-800"
                  >
                    <FolderGit2 className="h-4 w-4 text-accent" />
                    <span>Featured Projects</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateTo("#skills")}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink aria-selected:bg-surface-hover dark:aria-selected:bg-zinc-800"
                  >
                    <Code2 className="h-4 w-4 text-accent" />
                    <span>Technical Stack</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateTo("#experience")}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink aria-selected:bg-surface-hover dark:aria-selected:bg-zinc-800"
                  >
                    <User className="h-4 w-4 text-accent" />
                    <span>Work Experience</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => navigateTo("#education")}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink aria-selected:bg-surface-hover dark:aria-selected:bg-zinc-800"
                  >
                    <GraduationCap className="h-4 w-4 text-accent" />
                    <span>Education &amp; Certifications</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      onOpenChange(false);
                      onNavigate?.();
                      if (onOpenArchive) {
                        onOpenArchive();
                      } else {
                        router.push("/projects");
                      }
                    }}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink aria-selected:bg-surface-hover dark:aria-selected:bg-zinc-800"
                  >
                    <FolderGit2 className="h-4 w-4 text-accent" />
                    <span>Project Archive ({ARCHIVE_PROJECTS.length} Past Builds)</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Case Studies" className="mt-2 px-2 py-1.5 text-xs font-medium text-ink-subtle">
                  {PROJECTS.map((project) => (
                    <Command.Item
                      key={project.id}
                      onSelect={() => {
                        onOpenChange(false);
                        onNavigate?.();
                        onSelectProject(project);
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-ink aria-selected:bg-surface-hover dark:aria-selected:bg-zinc-800"
                    >
                      <span>{project.title}</span>
                      <span className="font-mono text-xs text-ink-subtle">{project.category}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Links" className="mt-2 px-2 py-1.5 text-xs font-medium text-ink-subtle">
                  <Command.Item
                    onSelect={() => {
                      onOpenChange(false);
                      onNavigate?.();
                      router.push("/resume");
                    }}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink aria-selected:bg-surface-hover dark:aria-selected:bg-zinc-800"
                  >
                    <FileText className="h-4 w-4 text-accent" />
                    <span>View &amp; Download PDF Resume</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      onOpenChange(false);
                      window.location.href = `mailto:${PROFILE.email}`;
                    }}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink aria-selected:bg-surface-hover dark:aria-selected:bg-zinc-800"
                  >
                    <Mail className="h-4 w-4 text-accent" />
                    <span>Email {PROFILE.email}</span>
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
