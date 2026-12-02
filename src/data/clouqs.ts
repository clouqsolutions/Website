/**
 * Content carried over verbatim from the live clouqs.in site.
 * Edit copy here; components only handle layout.
 */

export const hero = {
  lines: ["We Build It Right,", "We Build It Fast"],
  sub: "We design, develop and scale premium digital products for startups and enterprises across India. Crafted with pixel precision to accelerate your growth metrics.",
  primary: { label: "Get a Free Consultation", href: "/#contact" },
  secondary: { label: "Try It Yourself", href: "/#preview" },
  stats: [
    { value: "3+", label: "Projects Delivered" },
    { value: "100%", label: "Custom Solutions" },
    { value: "4.9/5", label: "Client Rating" },
  ],
};

export const businessSuite = {
  eyebrow: "Analytics Engine",
  title: "ClouQ Business Suite",
  tabs: [
    { id: "growth", label: "Growth", metric: "Live Active Clients", value: "14,284", delta: "+28.4%" },
    { id: "revenue", label: "Revenue", metric: "Startup Pipeline (Est.)", value: "₹38,45,264", delta: "+34.2%" },
    { id: "system", label: "System", metric: "Global Cloud Latency", value: "99.98%", delta: "Optimized" },
  ],
  chips: [
    { k: "Fast Deploy", v: "NextJS & AWS" },
    { k: "Global SEO", v: "100% Core Web" },
  ],
} as const;

export const why = {
  eyebrow: "Our Core Philosophy",
  title: "Why Businesses Choose ClouQ",
  intro: "We're not a 50-person agency and that's exactly why we work.",
  items: [
    {
      title: "100% Custom - Built, Not Templated",
      body: "No drag-and-drop themes, no recycled templates. Every line of code is written for your business, your workflow, and your customers - built to scale as you grow, not rebuilt from scratch in a year.",
    },
    {
      title: "Honest, Affordable Pricing",
      body: 'No inflated agency retainers or hidden "scope creep" invoices. You get senior-level engineering at a price that makes sense for a startup or growing business - because we know what it\'s like to watch every rupee.',
    },
    {
      title: "One-on-One Communication",
      body: "You speak directly with the engineers building your software - no account managers playing telephone, no messages lost in translation. Faster decisions, fewer meetings, zero frustration.",
    },
    {
      title: "Modern, Scalable Tech Stack",
      body: "We build with modern frameworks, cloud architectures, and clean patterns that your team can maintain and extend long after we've delivered. Code you'll actually be proud to own.",
    },
    {
      title: "Long-Term Partnership, Not Hit & Run",
      body: "We don't disappear after launch day. From monitoring and bug fixes to new feature sprints and scaling support, we're the technical backbone your business can rely on month after month.",
    },
    {
      title: "Agile & Fast Time-to-Market",
      body: "Two-week sprint cycles with live demos at every checkpoint. You see working software early and often - not a massive reveal months later that misses the mark.",
    },
  ],
};

export const bundlesIntro = {
  eyebrow: "Our Offerings",
  title: "Digital Solution Bundles",
  intro: "Complete, end-to-end service packages engineered to deliver business outcomes, not just lines of code.",
};

export const bundles = [
  {
    id: "website-app-development",
    title: "Website & App Development",
    tagline: "We design and build it - end to end.",
    body: "From your first sketch to a fully working product, we handle design, frontend, and backend under one roof. No coordinating between a designer, a developer, and a third-party freelancer - just one team, one timeline, one point of contact.",
    points: [
      "Custom UI/UX design",
      "Frontend development (Angular, responsive, fast-loading)",
      "Backend & database architecture (NestJS, MySQL)",
      "Web apps, business websites, and internal tools",
    ],
    cta: "Start Your Build",
    build: "Website",
  },
  {
    id: "search-and-be-seen",
    title: "Search & Be Seen",
    tagline: "A great website means nothing if no one finds it.",
    body: "We make sure customers searching for your business actually find you - on Google search and Google Maps. Technical SEO, content structure, and Google Business Profile management, all working together.",
    points: [
      "Search engine optimization (SEO)",
      "Google Business Profile setup & management",
      "Local search visibility",
      "Site speed & technical SEO health",
    ],
    cta: "Get Discovered",
    build: "SEO & Google Business",
  },
  {
    id: "launch-and-sell-online",
    title: "Launch & Sell Online",
    tagline: "Turn your website into a storefront.",
    body: "If you sell products or services, we build the systems to take payments, manage inventory, and integrate with the tools you already use - WhatsApp Business, payment gateways, CRMs, and more.",
    points: [
      "E-commerce development",
      "Payment gateway integration",
      "Third-party API & CRM integrations",
      "Custom checkout & inventory systems",
    ],
    cta: "Start Selling",
    build: "Website",
  },
  {
    id: "build-your-own-saas",
    title: "Build Your Own SaaS",
    tagline: "Turn your idea into a product people pay for.",
    body: "From idea to a fully working SaaS platform - we design, build, and ship subscription-based products with user accounts, billing, and dashboards baked in. Built to scale from your first 10 users to your first 10,000.",
    points: [
      "Multi-tenant architecture & user authentication",
      "Subscription billing & payment integration",
      "Admin & customer dashboards",
      "Reliable hosting that scales with your users",
    ],
    cta: "Start Your SaaS",
    build: "SaaS Product",
  },
];

/** Capability lists from the live site footer. */
export const coreCapabilities = [
  "UI/UX Design",
  "Website Development",
  "Full Stack Development",
  "Cloud Solutions",
  "GBP Optimization",
  "Local SEO",
];
export const advancedBuilds = ["E-Commerce Store", "SaaS Development", "Website Maintenance", "Business Branding"];

export const preview = {
  eyebrow: "Interactive Demo",
  title: "See What We'd Build for a Business Like Yours",
  intro: "Pick your business type below - and try a real, working preview of what we'd build for you.",
  footer: "Not just a preview. Experience it live - click, explore, and interact.",
  demos: [
    { id: "crewtrack", name: "CrewTrack", desc: "Staff Shifts & Check-in", tag: "Operations", url: "https://crewtrack.clouqs.app" },
    { id: "glowbook", name: "GlowBook & Spa", desc: "Appointments & Stylists", tag: "Booking Engine", url: "https://glowbook.clouqs.app" },
    { id: "quickcart", name: "QuickCart", desc: "Catalog & Instant Cart", tag: "Direct Sales", url: "https://quickcart.clouqs.app" },
  ],
} as const;

export const growth = {
  eyebrow: "The Transformation",
  title: ["The Reality Check:", "Before vs. After ClouQ"],
  intro: "Drag the slider to see how businesses evolve after engineering high-conversion web solutions with us.",
  hint: "Click and drag the center bar to compare",
  after: {
    title: "Powered by ClouQ (Peak)",
    badge: "Peak",
    items: [
      { t: "Professional Brand", d: "Sleek custom design aligned with industry leaders." },
      { t: "Google Presence", d: "Rank #1 on local maps with automated reviews." },
      { t: "More Traffic", d: "Fast, search-optimized code drives real leads." },
      { t: "More Customers", d: "Higher conversion layouts generate higher sales." },
    ],
  },
  before: {
    title: "Unoptimized Presence (Flatline)",
    items: [
      { t: "No Website", d: "Invisible to 97% of prospective customers." },
      { t: "No Branding", d: "Generic template reduces client trust." },
      { t: "No Google Visibility", d: "Failing to rank on Google Business search." },
      { t: "No Leads", d: "Wasted marketing funds and zero organic traffic." },
    ],
  },
};

export const contactCopy = {
  eyebrow: "Launch Your Growth Engine",
  title: ["Tell Us About", "Your Project."],
  intro: "Quick form - we review every brief personally and get back to you within a few hours.",
  guarantee: "Quick response guarantee: We will contact you within a few hours.",
  direct: "Or Reach Us Directly",
};

export const footerCopy = {
  blurb:
    "Design. Engineering. Scaling. We build high-performance, custom digital products for startups and local businesses globally.",
  office: "Global Deliveries / India Office",
};
