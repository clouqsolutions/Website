import { slug } from "@/lib/slug";

/**
 * The ten capabilities listed on the live clouqs.in (footer: "Core
 * Capabilities" and "Advanced Builds"). Descriptions are drawn from the
 * live site's own bundle copy.
 */
export type Capability = {
  slug: string;
  title: string;
  group: "Core Capabilities" | "Advanced Builds";
  short: string;
  description: string;
  tags: string[];
};

const raw: Omit<Capability, "slug">[] = [
  {
    title: "UI/UX Design",
    group: "Core Capabilities",
    short: "Interfaces designed around your customers.",
    description: "Custom UI/UX design for websites, apps and dashboards — no drag-and-drop themes, no recycled templates.",
    tags: ["Figma", "Prototyping", "Design systems"],
  },
  {
    title: "Website Development",
    group: "Core Capabilities",
    short: "Fast, responsive business websites.",
    description: "Business websites with responsive, fast-loading frontends, written for your business, your workflow and your customers.",
    tags: ["Angular", "Next.js", "Responsive"],
  },
  {
    title: "Full Stack Development",
    group: "Core Capabilities",
    short: "Design, frontend and backend under one roof.",
    description: "Web apps and internal tools with backend & database architecture — one team, one timeline, one point of contact.",
    tags: ["Angular", "NestJS", "MySQL"],
  },
  {
    title: "Cloud Solutions",
    group: "Core Capabilities",
    short: "Reliable hosting that scales with your users.",
    description: "Modern cloud architectures and fast deployments, built so your team can maintain and extend them long after delivery.",
    tags: ["AWS", "Next.js", "Deployment"],
  },
  {
    title: "GBP Optimization",
    group: "Core Capabilities",
    short: "Be found on Google Maps.",
    description: "Google Business Profile setup & management, so customers searching for your business on Google Maps actually find you.",
    tags: ["Google Business Profile", "Maps", "Reviews"],
  },
  {
    title: "Local SEO",
    group: "Core Capabilities",
    short: "A great website means nothing if no one finds it.",
    description: "Technical SEO, content structure and local search visibility, with site speed and technical SEO health working together.",
    tags: ["SEO", "Local search", "Core Web Vitals"],
  },
  {
    title: "E-Commerce Store",
    group: "Advanced Builds",
    short: "Turn your website into a storefront.",
    description: "Systems to take payments, manage inventory and check out, integrated with WhatsApp Business, payment gateways and CRMs.",
    tags: ["Payments", "Inventory", "WhatsApp Business"],
  },
  {
    title: "SaaS Development",
    group: "Advanced Builds",
    short: "Turn your idea into a product people pay for.",
    description: "Subscription products with multi-tenant architecture, user authentication, billing and admin & customer dashboards.",
    tags: ["Multi-tenancy", "Billing", "Dashboards"],
  },
  {
    title: "Website Maintenance",
    group: "Advanced Builds",
    short: "We don't disappear after launch day.",
    description: "Monitoring, bug fixes, new feature sprints and scaling support — the technical backbone your business can rely on.",
    tags: ["Monitoring", "Bug fixes", "Support"],
  },
  {
    title: "Business Branding",
    group: "Advanced Builds",
    short: "A professional brand your customers trust.",
    description: "Sleek custom design aligned with industry leaders, so your business looks as good online as it works.",
    tags: ["Identity", "Visual design", "Brand assets"],
  },
];

export const capabilities: Capability[] = raw.map((c) => ({ ...c, slug: slug(c.title) }));
