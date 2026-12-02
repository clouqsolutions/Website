/**
 * Site-wide configuration. Update contact details and social links here —
 * every page and the footer read from this file.
 */
export const site = {
  name: "ClouQ Solutions",
  shortName: "ClouQ",
  url: "https://clouqs.in",
  email: "clouqsolutions@gmail.com",
  phones: [
    { display: "+91 63699 33795", tel: "+916369933795" },
    { display: "+91 93441 93184", tel: "+919344193184" },
  ],
  description:
    "ClouQ Solutions designs, develops and scales premium digital products — websites, apps, SaaS, e-commerce and local SEO — for startups and enterprises across India.",
  regions: ["Coimbatore", "Chennai", "Bangalore"],
  /**
   * PLACEHOLDER: replace with the company's real profiles.
   * Set to null to hide a link everywhere.
   */
  social: {
    linkedin: null as string | null,
    github: null as string | null,
  },
} as const;

/** Desktop header links (same sections as the live clouqs.in navigation). */
export const nav = [
  { href: "/#why-clouq", label: "Why ClouQ" },
  { href: "/#services", label: "Services" },
  { href: "/#preview", label: "Live Preview" },
  { href: "/#growth", label: "Before vs After" },
  { href: "/work", label: "Work" },
] as const;

/** Full list used by the mobile menu and footer quick links. */
export const quickLinks = [
  { href: "/#hero", label: "Home" },
  { href: "/#why-clouq", label: "Why ClouQ" },
  { href: "/#services", label: "Services" },
  { href: "/#preview", label: "Live Preview" },
  { href: "/#growth", label: "Before vs After" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact Us" },
] as const;

export const whatsapp = (tel: string, text = "Hi ClouQ, I'd like to discuss a project.") =>
  `https://wa.me/${tel.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

export const mailto = (subject = "Project enquiry") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
