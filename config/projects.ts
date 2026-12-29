import type { IllustrationId, ValidCategory } from "./constants";

/**
 * Language-neutral project data. Translated copy (name, role, summary,
 * highlights, results) lives in `lib/i18n/dictionaries`, keyed by `id`.
 */
export interface ProjectInterface {
  id: string;
  company: string;
  category: ValidCategory[];
  techStack: string[];
  startDate: Date;
  endDate: Date;
  illustration: IllustrationId;
  /** Public source repository (shown as a link on the card). */
  repoLink?: string;
  /** Has its own page at /work/<id>. */
  caseStudy?: boolean;
  downloadLink?: string;
  siteLink?: string;
  /** Set only for installable software: drives SoftwareApplication structured data. */
  software?: { os: string; license: string };
}

export const Projects: ProjectInterface[] = [
  {
    id: "arcanakin",
    company: "ArcanaKin",
    category: ["Full Stack", "UX", "UI", "Design System"],
    techStack: ["Next.js", "React", "TypeScript", "Expo", "React Native", "PostgreSQL", "Drizzle", "Tailwind CSS", "Vercel"],
    startDate: new Date("2026-11-01"),
    endDate: new Date("2026-12-01"),
    illustration: "arcanakin",
    caseStudy: true,
    siteLink: "https://www.arcanakin.com.br",
  },
  {
    id: "zeroserver-control",
    company: "ZeroServer",
    category: ["Desktop"],
    techStack: ["Swift", "SwiftUI", "Swift Charts", "GraphQL", "Keychain", "launchd", "GitHub Actions"],
    startDate: new Date("2026-07-01"),
    endDate: new Date("2026-08-01"),
    illustration: "zeroserver-control",
    repoLink: "https://github.com/zeroserver-cc/zsc-osx-app",
    caseStudy: true,
    downloadLink: "https://github.com/zeroserver-cc/zsc-osx-app/releases/latest",
    siteLink: "https://zeroserver.cc",
    software: { os: "macOS 13+", license: "https://opensource.org/licenses/MIT" },
  },
  {
    id: "ragnarok",
    company: "Lojas Renner",
    category: ["Design System", "UX", "UI", "DesignOps", "Atomic Design"],
    techStack: ["Storybook", "React", "TypeScript", "Node.js", "Sass"],
    startDate: new Date("2021-03-01"),
    endDate: new Date("2021-08-01"),
    illustration: "ragnarok",
    caseStudy: true,
  },
  {
    id: "datalab",
    company: "Lojas Renner",
    category: ["Full Stack", "UX", "DevOps"],
    techStack: [
      "React",
      "Node.js",
      "GraphQL",
      "MongoDB",
      "Redis",
      "Docker",
      "Kubernetes",
      "Azure",
    ],
    startDate: new Date("2021-03-01"),
    endDate: new Date("2021-08-01"),
    illustration: "datalab",
  },
  {
    id: "aidron-ds",
    company: "Aidron",
    category: ["Design System", "UX", "UI", "DesignOps", "Atomic Design"],
    techStack: ["Storybook", "React", "TypeScript", "Sass"],
    startDate: new Date("2022-08-01"),
    endDate: new Date("2023-12-01"),
    illustration: "aidron-ds",
  },
  {
    id: "aidron-spa",
    company: "Aidron",
    category: ["Web Dev", "Frontend"],
    techStack: ["Next.js", "React", "Node.js", "CSS 3", "HTML 5"],
    startDate: new Date("2022-03-01"),
    endDate: new Date("2023-07-01"),
    illustration: "aidron-spa",
  },
];
