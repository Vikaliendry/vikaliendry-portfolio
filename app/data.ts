// All portfolio content lives here, so you can edit text without touching the layout.

export type SkillGroup = { group: string; items: string[] };
export type Job = {
  title: string;
  type: string;
  company: string;
  period: string;
  points: string[];
};
export type StoreLink = { label: string; href: string };
export type Screenshot = { src: string; alt: string };

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/vikaliendry-nathayana/";
export const GITHUB_URL = "https://github.com/Vikaliendry";
export const EMAIL = "vikalliendry14@gmail.com"; // isi emailmu, contoh: "nama@gmail.com"

export const codeLines: [string, string][] = [
  ["name", '"Vikaliendry"'],
  ["role", '"Frontend Developer"'],
  ["web", '["React.js", "Next.js"]'],
  ["mobile", '["React Native"]'],
];

export const skills: SkillGroup[] = [
  {
    group: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3"],
  },
  { group: "Mobile", items: ["React Native"] },
  { group: "UI", items: ["Material UI", "Responsive Design"] },
  { group: "Data & Realtime", items: ["REST APIs", "Axios", "WebSocket"] },
  { group: "Tools", items: ["Git", "GitHub"] },
];

export const storeLinks: StoreLink[] = [
  { label: "Visit website", href: "https://century-pharma.com/marketplace" },
  {
    label: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.century.member.release",
  },
  {
    label: "App Store",
    href: "https://apps.apple.com/id/app/century-marketplace/id6742816864",
  },
];

export const jobs: Job[] = [
  {
    title: "Frontend Developer",
    type: "Contract",
    company: "PT Pharos Indonesia",
    period: "Feb 2025 – Present",
    points: [
      "Serve as the sole frontend developer in a 7-member product team, handling both web and mobile development.",
      "Develop and maintain applications across multiple business domains, including e-commerce, healthcare, HR, and customer support.",
      "Build reusable components, develop new features, integrate REST APIs, and implement real-time communication using WebSocket.",
    ],
  },
  {
    title: "Frontend Developer",
    type: "Internship",
    company: "PT Pharos Indonesia",
    period: "Feb 2024 – Jan 2025",
    points: [
      "Developed frontend components and responsive user interfaces for internal and customer-facing applications.",
      "Integrated REST APIs and collaborated with the development team to deliver new features.",
      "Gained hands-on experience with React, Next.js, and modern frontend development practices.",
    ],
  },
];

export const screenshots: Screenshot[] = [
  {
    src: "/Project1/Gambar1.jpg",
    alt: "Century Marketplace mobile app, screen 1",
  },
  {
    src: "/Project1/Gambar2.jpg",
    alt: "Century Marketplace mobile app, screen 2",
  },
  {
    src: "/Project1/Gambar3.jpg",
    alt: "Century Marketplace mobile app, screen 3",
  },
];
