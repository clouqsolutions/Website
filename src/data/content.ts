import { why } from "./clouqs";

export const process = [
  {
    n: "01",
    title: "Discover",
    body: "Understand the business, users, goals and requirements.",
    detail: "Conversations, research and a clear picture of what success looks like.",
  },
  {
    n: "02",
    title: "Define",
    body: "Establish the scope, features, architecture and milestones.",
    detail: "A written scope and plan you can hold us to.",
  },
  {
    n: "03",
    title: "Design",
    body: "Create user flows, wireframes and polished product interfaces.",
    detail: "Interfaces you can click through before a line of production code.",
  },
  {
    n: "04",
    title: "Develop",
    body: "Build the frontend, backend, database and integrations.",
    detail: "Short cycles with working software shown at every checkpoint.",
  },
  {
    n: "05",
    title: "Deliver",
    body: "Test, optimise and deploy the final application.",
    detail: "Quality checks, performance tuning and a calm launch.",
  },
  {
    n: "06",
    title: "Evolve",
    body: "Support, maintain and improve the product.",
    detail: "Monitoring, fixes and new features as your product grows.",
  },
];

/** The six reasons from the live clouqs.in "Why ClouQ" section. */
export const principles = why.items;

/**
 * TEAM — PLACEHOLDERS.
 * Replace every bracketed value with real information. Set `photo` to an
 * image path in /public (e.g. "/team/founder.jpg") to replace the monogram.
 */
export type TeamMember = {
  role: string;
  name: string;
  designation: string;
  photo: string | null;
  experience: string;
  specialisations: string[];
  stack: string[];
  linkedin: string | null;
  github: string | null;
};

export const team: TeamMember[] = [
  {
    role: "Founder / Software Engineer",
    name: "[Founder name]",
    designation: "[Designation]",
    photo: null,
    experience: "[Professional experience — a short summary of background and the kind of products built.]",
    specialisations: ["[Specialisation]", "[Specialisation]", "[Specialisation]"],
    stack: ["[Technology]", "[Technology]", "[Technology]", "[Technology]"],
    linkedin: null,
    github: null,
  },
  {
    role: "Software Engineer / Technical Partner",
    name: "[Partner name]",
    designation: "[Designation]",
    photo: null,
    experience: "[Professional experience — a short summary of background and the kind of products built.]",
    specialisations: ["[Specialisation]", "[Specialisation]", "[Specialisation]"],
    stack: ["[Technology]", "[Technology]", "[Technology]", "[Technology]"],
    linkedin: null,
    github: null,
  },
];

/* Enquiry form options — exactly as on the live clouqs.in form. */
export const businessTypes = [
  "Startup",
  "Staffing Management",
  "Education",
  "Restaurant",
  "E-Commerce",
  "Retail shop",
  "Salon & Wellness",
  "Healthcare & Clinic",
  "Real Estate",
  "Others",
] as const;

export const buildTypes = ["Website", "Mobile App", "SaaS Product", "SEO & Google Business", "Maintenance & Support"] as const;

export const budgets = [
  "Under ₹15,000",
  "₹15,000 – ₹40,000",
  "₹40,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000+",
  "Not sure yet",
] as const;