export type Project = {
  name: string;
  years: string;
  description: string;
  tags: string[];
  href?: string;
};

export const selectedWork: Project[] = [
  {
    name: "Lyric",
    years: "2026 — Now",
    description:
      "Collaborative scenario planning for an AI supply chain platform: cell-level diff review, conflict resolution, and one-step submit across a million+ data cells.",
    tags: ["TypeScript", "React", "Data"],
  },
  {
    name: "Wayground",
    years: "2023 — 2026",
    description:
      "Frontend platform for a 90M+ DAU product. Led the migration from a 300-route monolith to microfrontends, cut build time in half, and shipped SSG that took P99 from 5.2s to 1s.",
    tags: ["Microfrontends", "Performance", "CI/CD"],
  },
  {
    name: "ZebPay",
    years: "2021 — 2023",
    description:
      "Exchange web app and design system from scratch for a product handling $100M+/day in transaction volume. Led a global team of 11 engineers.",
    tags: ["React", "Design Systems", "Leadership"],
  },
  {
    name: "TaxNodes",
    years: "2022 — 2023",
    description:
      "Founding engineer: designed the frontend architecture and shipped the MVP for a crypto tax platform, contributing to a $1.6M seed round.",
    tags: ["Architecture", "MVP"],
  },
];

export const sideProjects: Project[] = [
  {
    name: "This site",
    years: "2026",
    description:
      "A small, fast personal site built with Next.js, TypeScript, and plain CSS.",
    tags: ["Next.js", "TypeScript", "CSS"],
    href: "https://github.com/ChaitanyaGadodia/personal-website",
  },
];
