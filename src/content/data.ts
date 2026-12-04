export type Service = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
};
export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  services: string[];
};

export const services: Service[] = [
  {
    slug: "ai-automation-and-agents",
    title: "AI Development, Automation & Agents",
    summary: "Custom AI tools, workflow automation and agentic systems that take real work off your team.",
    body: [
      "We design and build AI features and autonomous agents around your actual workflows: lead qualification, document handling, customer follow-up, calculators and internal tools.",
      "Every build starts with one measurable job to be done, then grows from a working first version rather than a long specification.",
    ],
    deliverables: ["AI agents and assistants", "Workflow automation", "AI-powered calculators and tools", "LLM integrations with your existing systems"],
    faqs: [
      { q: "What is an AI agent?", a: "An AI agent is software that uses a language model to decide on and carry out multi-step tasks, such as researching, drafting and updating a system, with defined limits and human review where it matters." },
      { q: "Can AI tools connect to our existing systems?", a: "Yes. We integrate with CRMs, email, spreadsheets, websites and internal databases through their APIs." },
    ],
  },
  {
    slug: "website-design-and-development",
    title: "Website Design for Mortgage, Real Estate & Enterprise",
    summary: "Fast, search-friendly websites built to generate leads for mortgage, real estate, business and enterprise clients.",
    body: [
      "iToolPro has built lead-generating websites for the Canadian mortgage industry for 20 years. We combine clear design, compliance awareness and technical SEO so pages rank and convert.",
      "Sites are built so every important page delivers its full text in the HTML, which helps both search engines and AI answer engines understand and cite them.",
    ],
    deliverables: ["Custom website design", "Technical SEO and structured data", "Lead capture and calculators", "CMS so your team can edit content"],
    faqs: [
      { q: "Do you build sites for regulated industries?", a: "Yes. Our work includes mortgage and insurance clients, and our founder holds RECO and FSRA licences." },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    summary: "iOS and Android apps, from first prototype to App Store release.",
    body: ["We build mobile apps that connect to your website, data and AI tools, starting with a focused first release you can put in front of users quickly."],
    deliverables: ["iOS and Android apps", "App backends and APIs", "App Store submission"],
    faqs: [],
  },
  {
    slug: "software-and-applications",
    title: "Custom Software & Applications",
    summary: "Web applications, dashboards and internal software built to fit how your business works.",
    body: ["From quoting tools to partner dashboards, we build maintainable software on modern TypeScript stacks with clear documentation."],
    deliverables: ["Web applications", "Dashboards and reporting", "Integrations and APIs"],
    faqs: [],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    summary: "Security reviews and hardening for websites, applications and the accounts behind them.",
    body: ["We review websites and applications for common vulnerabilities, tighten access and hosting configuration, and set up monitoring and backups."],
    deliverables: ["Website and application security review", "Access and hosting hardening", "Backup and monitoring setup"],
    faqs: [],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "canada-guaranty-ppi-calculator",
    client: "Canada Guaranty Mortgage Insurance Company",
    title: "PPI calculator for a national mortgage insurer",
    summary: "An interactive calculator built for Canada Guaranty.",
    challenge: "Canada Guaranty needed a clear, accurate calculator that mortgage professionals could use on the web.",
    solution: "iToolPro designed and built the PPI calculator as a fast, accessible web tool aligned with the client's brand.",
    services: ["Software & Applications", "Website Design"],
  },
  {
    slug: "lotus-loans-and-mortgages",
    client: "Lotus Loans and Mortgages Corp.",
    title: "Mortgage website and content for Lotus Loans",
    summary: "Ongoing web development and mortgage content for a Canadian brokerage.",
    challenge: "A mortgage brokerage needed a site that explains products clearly and generates qualified enquiries.",
    solution: "iToolPro builds and maintains the site and its mortgage content pages with SEO-focused structure.",
    services: ["Website Design", "SEO Content"],
  },
  {
    slug: "plangenius-comparison-platform",
    client: "PlanGenius.ca",
    title: "A Canadian telecom and internet comparison platform",
    summary: "An in-house platform comparing internet and mobile plans across Canadian carriers.",
    challenge: "Canadians struggle to compare internet and mobile plans across providers.",
    solution: "iToolPro built and operates PlanGenius.ca, with comparison content and an awards programme recognising carriers.",
    services: ["Website Design", "SEO Content", "Software & Applications"],
  },
];

import postsData from "./posts.json";

export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  html: string;
};

// Posts migrated from the old WordPress blog. Used until/unless Sanity has posts.
export const posts: Post[] = postsData as Post[];
