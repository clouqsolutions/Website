/**
 * Portfolio projects.
 *
 * IMPORTANT: these are independently developed concept products, not client
 * work. `status` drives the labels shown across the site — update it (and add
 * real screenshots/links) as each product ships.
 */
export type ProjectStatus = "concept" | "in-development" | "live";

export type Project = {
  slug: "flowpilot" | "cartly" | "documind";
  index: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  features: string[];
  problem: string;
  approach: string[];
  stack: { layer: string; tools: string }[];
  next: string;
  /** Live demo / repository links — null until the product exists. */
  links: { demo: string | null; repo: string | null };
  tone: "sage" | "sand" | "night";
};

export const statusLabel: Record<ProjectStatus, string> = {
  concept: "Concept",
  "in-development": "Independent build · In development",
  live: "Independent product · Live",
};

export const projects: Project[] = [
  {
    slug: "flowpilot",
    index: "01",
    name: "FlowPilot",
    category: "SaaS / Full-stack Web Application",
    summary: "Project and task management for small teams.",
    description:
      "A project and task management platform designed to help small teams organise projects, collaborate and track progress.",
    status: "in-development",
    features: [
      "Workspace management",
      "Team management",
      "Project creation",
      "Task assignment",
      "Progress tracking",
      "Activity dashboards",
      "Role-based access",
    ],
    problem:
      "Small teams often juggle chat threads, spreadsheets and heavyweight enterprise tools to keep work moving. FlowPilot explores what a focused, fast project tool looks like when it is designed for teams of five to fifty — with just enough structure to stay organised and nothing that slows people down.",
    approach: [
      "Multi-tenant workspaces with isolated data per organisation.",
      "Role-based permissions for owners, admins, members and guests.",
      "Board and list views backed by a single, consistent task model.",
      "Activity feed and dashboards computed from an event log, so progress is always traceable.",
    ],
    stack: [
      { layer: "Frontend", tools: "Next.js, TypeScript, Tailwind CSS" },
      { layer: "Backend", tools: "Node.js / NestJS, REST API" },
      { layer: "Data", tools: "PostgreSQL, Prisma" },
      { layer: "Auth", tools: "Session-based auth with role-based access control" },
    ],
    next: "Core workspace, project and task flows are being built first, followed by dashboards and team permissions.",
    links: { demo: null, repo: null },
    tone: "sage",
  },
  {
    slug: "cartly",
    index: "02",
    name: "Cartly",
    category: "E-commerce / Web Application",
    summary: "A modern, seamless online shopping experience.",
    description:
      "A modern e-commerce platform designed to provide a seamless online shopping experience.",
    status: "in-development",
    features: [
      "Product catalogue",
      "Product search and filtering",
      "Shopping cart",
      "Checkout",
      "Payment integration",
      "Order management",
      "Customer accounts",
    ],
    problem:
      "Template storefronts are quick to launch but hard to make distinctive or fast. Cartly is a reference build for a custom commerce experience: quick to browse, simple to check out, and backed by an admin that makes orders easy to manage.",
    approach: [
      "Catalogue with faceted search and filtering that stays fast as products grow.",
      "Persistent cart that survives sign-in and device changes.",
      "Checkout designed around Indian payment methods, with gateway integration in test mode.",
      "Order lifecycle and customer accounts with clear order history.",
    ],
    stack: [
      { layer: "Frontend", tools: "Next.js, TypeScript, Tailwind CSS" },
      { layer: "Backend", tools: "Node.js, REST API, webhooks" },
      { layer: "Data", tools: "PostgreSQL, search index" },
      { layer: "Payments", tools: "Razorpay / Stripe (test mode)" },
    ],
    next: "Catalogue, search and cart are in progress. Checkout and payment integration follow, then the order management admin.",
    links: { demo: null, repo: null },
    tone: "sand",
  },
  {
    slug: "documind",
    index: "03",
    name: "DocuMind",
    category: "AI / Automation / Web Application",
    summary: "AI-assisted extraction of structured data from documents.",
    description:
      "An AI-assisted document processing application that extracts structured information from uploaded documents.",
    status: "in-development",
    features: [
      "Document upload",
      "AI-powered data extraction",
      "Review and correction",
      "Structured data display",
      "CSV and Excel export",
      "Processing history",
    ],
    problem:
      "Invoices, forms and receipts still get typed into spreadsheets by hand. DocuMind explores an AI-assisted workflow where models do the first pass of extraction and people stay in control — reviewing, correcting and exporting clean, structured data.",
    approach: [
      "Upload pipeline for PDFs and images with background processing.",
      "Language-model extraction into a defined schema, with per-field confidence.",
      "Side-by-side review screen to verify and correct extracted values.",
      "Export to CSV and Excel, with a searchable processing history.",
    ],
    stack: [
      { layer: "Frontend", tools: "Next.js, TypeScript, Tailwind CSS" },
      { layer: "Backend", tools: "Python / FastAPI, job queue" },
      { layer: "AI", tools: "OCR + large language model extraction" },
      { layer: "Data", tools: "PostgreSQL, object storage" },
    ],
    next: "Upload and extraction pipeline first, then the review interface and exports.",
    links: { demo: null, repo: null },
    tone: "night",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
