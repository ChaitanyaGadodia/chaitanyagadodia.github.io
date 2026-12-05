export const site = {
  name: "Chaitanya Gadodia",
  role: "Software Engineer",
  location: "Bengaluru, India",
  email: "chaitanya.gadodia01@gmail.com",
  github: "https://github.com/ChaitanyaGadodia",
  description:
    "Chaitanya Gadodia is a software engineer in Bengaluru building fast, reliable web interfaces at scale.",
} as const;

export type TimelineEntry = {
  when: string;
  role: string;
  company: string;
  description: string;
};

export const timeline: TimelineEntry[] = [
  {
    when: "2026 — Now",
    role: "Software Engineer III",
    company: "Lyric",
    description:
      "Building collaborative scenario planning for an AI supply chain platform — cell-level diff review, conflict resolution, and one-step submit across a million+ data cells.",
  },
  {
    when: "2023 — 2026",
    role: "Software Engineer (L5)",
    company: "Wayground",
    description:
      "Led frontend platform work for a 90M+ DAU product: microfrontends, performance, CI/CD, and a 300-route monolith migration.",
  },
  {
    when: "2021 — 2023",
    role: "Tech Lead",
    company: "ZebPay",
    description:
      "Led a global team of 11 engineers and built the exchange web app and design system from scratch.",
  },
  {
    when: "2022 — 2023",
    role: "Founding Engineer",
    company: "TaxNodes",
    description:
      "Designed the frontend architecture and shipped the MVP for a crypto tax platform.",
  },
  {
    when: "2020 — 2021",
    role: "Senior Software Engineer",
    company: "Anarock",
    description:
      "Led web efforts and owned the build pipelines, web apps, and JS SDK.",
  },
];
