import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Archive",
  description:
    "Explore flagship engineering builds alongside past client platforms, enterprise POS systems, analytics dashboards, and web storefronts by Htoo Aung Khant.",
};

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
