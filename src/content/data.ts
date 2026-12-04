export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  title: string;
  short: string;
  h1: string;
  summary: string;
  answer: string;
  intro: string[];
  features: { t: string; d: string }[];
  useCases: { t: string; items: string[] }[];
  deliverables: string[];
  faqs: Faq[];
  related: string[];
  icon: "agent" | "app" | "enterprise" | "mobile" | "security" | "web";
};
export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  delivered: string[];
  services: string[];
  tags: string[];
  art: "ppi" | "mortgedge" | "lotus" | "ratesheet" | "plangenius" | "airbnb" | "roofup" | "baltic";
  url?: string;
  publishedAt: string;
};

export const services: Service[] = [
  {
    slug: "ai-automation-and-agents",
    title: "AI agents and automation",
    short: "Agentic systems that read, decide and act across your tools.",
    h1: "AI agents that do real work inside your business.",
    summary: "Custom AI agents and workflow automation that read, decide and act across your tools, with people approving what matters. Built and secured by iToolPro.",
    answer: "An AI agent is software that uses a language model to read information, decide what to do and take actions in your systems, with limits and human approval where it matters. iToolPro designs, builds, secures and supports custom AI agents that take repetitive work off your team.",
    intro: [
      "A traditional automation follows fixed rules. An AI agent reads what arrives, works out what it means and chooses the next step, whether that is an email, a document or a form submission.",
      "We build agents around one well-defined job first, connect them to the systems your team already uses, and add the approval and logging steps that make them safe to run in a real business.",
    ],
    features: [
      { t: "Intake and qualification", d: "Read enquiries, check your records, draft replies and route each one to the right person." },
      { t: "Document and data processing", d: "Extract, check and file information from documents, emails and forms." },
      { t: "Research and reporting", d: "Gather information from approved sources and prepare briefings and reports." },
      { t: "Internal assistants", d: "Answer staff questions from your own policies, procedures and knowledge base." },
      { t: "Workflow orchestration", d: "Coordinate steps across your CRM, email, calendar and internal tools." },
      { t: "Monitoring and alerts", d: "Watch for exceptions and escalate the ones that need a person." },
    ],
    useCases: [
      { t: "Mortgage and lending", items: ["Qualify and route new enquiries", "Check application documents for completeness", "Summarise client conversations into the file"] },
      { t: "Real estate", items: ["Respond to listing enquiries around the clock", "Prepare comparison and market briefings", "Keep the CRM up to date automatically"] },
      { t: "Enterprise operations", items: ["Triage internal requests and tickets", "Reconcile data across systems", "Produce recurring reports for managers"] },
    ],
    deliverables: ["A working agent connected to your systems", "Approval steps where people stay in control", "Security review before anything goes live", "Documentation and a clean handover", "Monitoring and ongoing improvement"],
    faqs: [
      { q: "What is an AI agent?", a: "An AI agent is software that uses a language model to decide on and carry out multi-step tasks, such as researching, drafting and updating a system, with defined limits and human review where it matters." },
      { q: "Will an AI agent replace my staff?", a: "Our agents are built to take repetitive work off your team and prepare decisions for people to approve. You choose where a person stays in the loop." },
      { q: "How is my data protected?", a: "We review access, data handling and prompts before launch, and connect agents only to the systems and data they need for their job." },
      { q: "Can an agent work with the tools we already use?", a: "Yes. We integrate with CRMs, email, calendars, documents and databases through their APIs rather than asking you to replace them." },
      { q: "How do we get started?", a: "Book a 15-minute call. We talk through the process you want to improve and tell you what a first prototype would involve." },
    ],
    related: ["custom-ai-applications", "enterprise-software", "cybersecurity"],
    icon: "agent",
  },
  {
    slug: "custom-ai-applications",
    title: "Custom AI applications",
    short: "Copilots, assistants and document tools built on your data.",
    h1: "Custom AI applications built around your data and workflows.",
    summary: "Custom AI applications for business: copilots, assistants, document tools and calculators built on your data, designed and secured by iToolPro.",
    answer: "A custom AI application is a purpose-built tool that uses AI models on your own data and workflows, such as an assistant, a document analyser or an intelligent calculator. iToolPro designs, builds and secures custom AI applications for mortgage, real estate and enterprise teams.",
    intro: [
      "Off-the-shelf AI tools are generic. A custom application is shaped around your documents, your terminology and the decisions your team actually makes.",
      "We start with a working prototype on your data so you can judge the result before committing to a full build.",
    ],
    features: [
      { t: "Copilots and assistants", d: "Helpers that sit inside your team's workflow and answer from your own knowledge." },
      { t: "Document intelligence", d: "Tools that read, classify, summarise and check documents at scale." },
      { t: "AI-powered calculators", d: "Interactive tools that guide a client to a clear answer and capture the lead." },
      { t: "Search and Q&A", d: "Ask questions of your policies, contracts and product information in plain language." },
      { t: "Content and reporting tools", d: "Draft, review and format recurring content to your standards." },
      { t: "Integrations", d: "Connect the application to your CRM, email, storage and internal systems." },
    ],
    useCases: [
      { t: "Mortgage and lending", items: ["Client-facing mortgage tools and calculators", "Assistants that explain products to borrowers", "Internal tools for broker teams"] },
      { t: "Insurance", items: ["Calculators and eligibility tools", "Document review assistants", "Bilingual English and French tools"] },
      { t: "Enterprise", items: ["Internal knowledge assistants", "Report and brief generators", "Customer-facing guided tools"] },
    ],
    deliverables: ["A working application on your data", "Integration with your existing systems", "Security and privacy review", "Documentation and handover", "Support and iteration after launch"],
    faqs: [
      { q: "What is a custom AI application?", a: "It is software built for your business that uses AI models on your own data and processes, such as an assistant, a document tool or an intelligent calculator." },
      { q: "Do you build tools that clients use directly?", a: "Yes. We build client-facing tools such as calculators and guided assistants, as well as internal tools for staff." },
      { q: "Can the application work in English and French?", a: "Yes. We have built bilingual tools, including an English and French calculator for a national mortgage insurer." },
      { q: "Which AI models do you use?", a: "We choose the model that fits the task, the data sensitivity and the budget, and design the application so models can be swapped as the technology changes." },
    ],
    related: ["ai-automation-and-agents", "enterprise-software", "website-design-and-development"],
    icon: "app",
  },
  {
    slug: "enterprise-software",
    title: "Enterprise software",
    short: "Platforms, portals and dashboards that replace spreadsheets.",
    h1: "Enterprise software engineered to fit how you work.",
    summary: "Custom enterprise software: internal platforms, portals, dashboards and integrations that replace spreadsheets and disconnected tools. Built by iToolPro.",
    answer: "Custom enterprise software is a platform, portal or dashboard built around how your organisation works, replacing spreadsheets and disconnected tools. iToolPro builds maintainable web applications, dashboards and integrations on modern TypeScript stacks, with security and documentation included.",
    intro: [
      "Many teams run critical work through spreadsheets and stitched-together tools. Custom software gives you one place to work, with the rules and reporting your business needs.",
      "We build on modern, well-supported stacks and document everything, so your software remains maintainable long after launch.",
    ],
    features: [
      { t: "Internal platforms", d: "Systems that manage your core processes end to end." },
      { t: "Client and partner portals", d: "Secure, branded portals for the people you work with." },
      { t: "Dashboards and reporting", d: "Live views of the numbers managers need." },
      { t: "Integrations and APIs", d: "Connect your systems so data moves without re-keying." },
      { t: "AI built in", d: "Add agents and AI features where they remove real work." },
      { t: "Migration", d: "Move off legacy tools and spreadsheets without losing data." },
    ],
    useCases: [
      { t: "Finance and lending", items: ["Quoting and calculation tools", "Application and case tracking", "Compliance-aware workflows"] },
      { t: "Operations", items: ["Request and ticket management", "Scheduling and resource tracking", "Document workflows"] },
      { t: "Management", items: ["Executive dashboards", "Recurring report automation", "Cross-system data views"] },
    ],
    deliverables: ["Production-grade, tested software", "Integration with your existing systems", "Security review", "Documentation and handover", "Ongoing support"],
    faqs: [
      { q: "What is custom enterprise software?", a: "It is software built specifically for your organisation's processes, rather than a generic product you adapt to. It typically replaces spreadsheets and disconnected tools with one maintainable system." },
      { q: "What technology do you build with?", a: "We build on modern TypeScript stacks and widely supported frameworks, and we document the system so other developers can maintain it." },
      { q: "Can you work with our legacy systems?", a: "Yes. We integrate with existing systems through their APIs or data exports and plan migrations carefully." },
      { q: "Do you provide support after launch?", a: "Yes. We offer monitoring, support and continued development after go-live." },
    ],
    related: ["ai-automation-and-agents", "custom-ai-applications", "cybersecurity"],
    icon: "enterprise",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile applications",
    short: "iOS and Android apps, from prototype to release.",
    h1: "Mobile apps, from first prototype to App Store release.",
    summary: "iOS and Android mobile app development with AI built in where it helps: prototype to App Store release, with backends and APIs. Built by iToolPro.",
    answer: "Mobile app development is the design and build of iOS and Android apps that connect to your website, data and AI tools. iToolPro takes apps from first prototype to App Store release, including the backend and APIs behind them.",
    intro: [
      "We build mobile apps that connect to your website, data and AI tools, starting with a focused first release you can put in front of users quickly.",
      "From there we iterate on real usage rather than guessing at a long feature list.",
    ],
    features: [
      { t: "iOS and Android", d: "Apps for both platforms from a shared, maintainable codebase." },
      { t: "Backends and APIs", d: "The services, data and authentication your app depends on." },
      { t: "AI inside the app", d: "Assistants, search and automation that make the app smarter." },
      { t: "App Store release", d: "Submission, review and launch handled for you." },
    ],
    useCases: [
      { t: "Client apps", items: ["Account and document access", "Notifications and messaging", "Guided tools and calculators"] },
      { t: "Field and team apps", items: ["Data capture on the go", "Task and schedule management", "Secure internal communication"] },
      { t: "Product apps", items: ["Consumer-facing products", "Companion apps for a web platform", "Pilot and MVP releases"] },
    ],
    deliverables: ["iOS and Android apps", "App backend and APIs", "App Store submission", "Documentation", "Support and updates"],
    faqs: [
      { q: "Do you build both iOS and Android apps?", a: "Yes. We build for both platforms and plan the project so they stay consistent." },
      { q: "Can the app connect to our website and systems?", a: "Yes. Apps connect to your existing website, database and tools through APIs." },
      { q: "Can you handle App Store submission?", a: "Yes. We prepare the listing, handle submission and respond to review feedback." },
    ],
    related: ["enterprise-software", "custom-ai-applications", "cybersecurity"],
    icon: "mobile",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    short: "Security reviews and hardening for apps, agents and accounts.",
    h1: "Cybersecurity for applications, AI agents and the accounts behind them.",
    summary: "Cybersecurity reviews and hardening for websites, applications, AI agents and accounts: access, hosting, backups and monitoring. Delivered by iToolPro.",
    answer: "Cybersecurity for a business website or application means reviewing it for common vulnerabilities, tightening access and hosting configuration, and setting up monitoring and backups. iToolPro reviews and hardens websites, applications and AI agents, and secures what it builds.",
    intro: [
      "Security is part of every system we build, and we also review and harden existing ones.",
      "AI agents add new risks, such as over-broad access and prompt manipulation, so we review those specifically.",
    ],
    features: [
      { t: "Security review", d: "A structured review of your website or application for common vulnerabilities." },
      { t: "Access hardening", d: "Tighter accounts, permissions and authentication." },
      { t: "Hosting configuration", d: "Safer hosting, headers, certificates and settings." },
      { t: "Backups and recovery", d: "Reliable backups and a plan to restore them." },
      { t: "Monitoring", d: "Alerts for suspicious activity and downtime." },
      { t: "AI agent review", d: "Access scope, data handling and prompt-injection risks for AI systems." },
    ],
    useCases: [
      { t: "Websites", items: ["WordPress and CMS hardening", "Plugin and update review", "Form and spam protection"] },
      { t: "Applications", items: ["Authentication and authorisation review", "API and data exposure review", "Dependency and configuration review"] },
      { t: "AI systems", items: ["Agent permission scoping", "Data handling and logging", "Approval and escalation design"] },
    ],
    deliverables: ["A written security review", "Prioritised fixes", "Hardened access and hosting", "Backup and monitoring setup", "Follow-up support"],
    faqs: [
      { q: "What does a website security review include?", a: "We check for common vulnerabilities, review access and permissions, assess hosting configuration and plugins, and give you a prioritised list of fixes." },
      { q: "Do you secure AI agents?", a: "Yes. We review what an agent can access, how it handles data and how it can be manipulated, and design approval steps accordingly." },
      { q: "Can you fix the issues you find?", a: "Yes. We can implement the fixes or hand a clear list to your team." },
    ],
    related: ["ai-automation-and-agents", "enterprise-software", "website-design-and-development"],
    icon: "security",
  },
  {
    slug: "website-design-and-development",
    title: "Websites, SEO and AEO",
    short: "Search-friendly sites built to be found by people and AI.",
    h1: "Websites built to rank in search and to be cited by AI.",
    summary: "Fast, search-friendly websites with technical SEO and AEO built in, for mortgage, real estate and enterprise clients. Designed and built by iToolPro.",
    answer: "SEO is optimising a website to rank in search engines, and AEO (answer engine optimisation) is structuring it so AI assistants can understand and cite it. iToolPro builds fast websites with clean HTML, structured data and answer-first content, and has built lead-generating sites for the mortgage industry for 20 years.",
    intro: [
      "iToolPro has built lead-generating websites for the Canadian mortgage industry for 20 years. We combine clear design, compliance awareness and technical SEO so pages rank and convert.",
      "Every important page delivers its full text in the HTML, with structured data and clear answers, which helps both search engines and AI answer engines understand and cite it.",
    ],
    features: [
      { t: "Design and build", d: "Custom, fast, accessible websites aligned with your brand." },
      { t: "Technical SEO", d: "Clean architecture, metadata, sitemaps and performance." },
      { t: "AEO and structured data", d: "Schema markup and answer-first content for AI assistants." },
      { t: "Content", d: "Service pages, guides and FAQs written to be found and cited." },
      { t: "Lead capture", d: "Forms, calculators and tools that turn visitors into enquiries." },
      { t: "CMS", d: "A simple editor so your team can update content." },
    ],
    useCases: [
      { t: "Mortgage brokers and lenders", items: ["Product and city pages", "Calculators and lead forms", "Compliance-aware content"] },
      { t: "Real estate", items: ["Listing and neighbourhood pages", "Lead-generation landing pages", "Local search presence"] },
      { t: "Enterprise", items: ["Corporate sites and resource centres", "Knowledge and documentation sites", "Multi-language sites"] },
    ],
    deliverables: ["A custom website", "Technical SEO and structured data", "AEO-ready content structure", "Lead capture and analytics", "Training and support"],
    faqs: [
      { q: "What is the difference between SEO and AEO?", a: "SEO helps a site rank in search results. AEO, or answer engine optimisation, structures content so AI assistants such as ChatGPT, Gemini and Perplexity can understand, trust and cite it." },
      { q: "Do you build sites for regulated industries?", a: "Yes. Our work includes mortgage and insurance clients, and our founder holds RECO and FSRA licences." },
      { q: "Can you guarantee first-page rankings?", a: "No one can honestly guarantee rankings or AI citations. We build every technical and content foundation that influences them and measure the results." },
      { q: "Will my team be able to edit the site?", a: "Yes. We use a content management system so your team can update pages without a developer." },
    ],
    related: ["custom-ai-applications", "ai-automation-and-agents", "cybersecurity"],
    icon: "web",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "canada-guaranty-ppi-calculator",
    client: "Canada Guaranty Mortgage Insurance Company",
    title: "Three mortgage calculators for Canada Guaranty",
    category: "Mortgage insurance",
    summary: "Purchase Plus Improvements, mortgage payment and insurance premium calculators for a national mortgage insurer, in English and French.",
    challenge: "Canada Guaranty needed clear, dependable calculators that home buyers and mortgage professionals could use directly on its own website, in both of Canada's official languages.",
    solution: "iToolPro designed and built three calculators as fast, accessible web tools aligned with the client's brand, and embedded them on canadaguaranty.ca, where they sit in the Tools and Resources menus for both home buyers and lenders and mortgage professionals.",
    delivered: ["Purchase Plus Improvements calculator", "Mortgage payment calculator that compares scenarios and payment frequencies, from monthly to accelerated weekly", "Insurance premium calculator that estimates the premium rate from product type, down payment and amortization", "English and French versions", "Embedded on the client's own website, with clear illustrative-results disclaimers"],
    url: "https://www.canadaguaranty.ca/",
    services: ["Custom software and applications", "Website design"],
    tags: ["Software", "Web"],
    art: "ppi",
    publishedAt: "2026-10-23",
  },
  {
    slug: "mortgedge-mortgage-platform",
    client: "MortgEDGE",
    title: "MortgEDGE: a mortgage platform with AI lead-generation tools",
    category: "Mortgage brokerage",
    summary: "A new mortgage platform with AI-powered lead-generation tools and Ontario-focused SEO and AEO content.",
    challenge: "MortgEDGE needed a new website for Ontario residential mortgages, with a focus on alternative lending, that helps borrowers reach an answer quickly and generates qualified enquiries.",
    solution: "iToolPro built a calculator-driven website with a full library of Ontario mortgage pages: purchase, renewal, refinance, self-employed, newcomer, private and bad-credit lending, plus rate pages by term and location and a Mortgage Hub of guides. The site is live at mortgedge.ca.",
    delivered: ["A calculator-driven website platform", "Nine mortgage calculators, including payment, affordability, renewal and penalty", "Product pages for more than 20 mortgage types", "Rate pages by term and location", "A Mortgage Hub of guides for SEO and AEO", "Free-consultation booking and an online application"],
    url: "https://www.mortgedge.ca/",
    services: ["Website design", "AI applications", "SEO and AEO content"],
    tags: ["AI tools", "Website", "SEO and AEO"],
    art: "mortgedge",
    publishedAt: "2026-09-14",
  },
  {
    slug: "lotus-loans-and-mortgages",
    client: "Lotus Loans and Mortgages Corp.",
    title: "Lotus Loans and Mortgages: a mortgage website, now being redesigned",
    category: "Mortgage brokerage",
    summary: "A WordPress site with in-depth reverse-mortgage content, team pages and a custom mega menu.",
    challenge: "A licensed Ontario mortgage brokerage needed a site that explains complex products such as reverse mortgages clearly, builds trust and generates qualified enquiries.",
    solution: "iToolPro built and maintains the current site, including in-depth reverse-mortgage guides, individual team pages, lead-generation landing pages, a custom mega menu and prominent display of the brokerage's FSRA licence.",
    delivered: ["In-depth reverse-mortgage guides and comparisons", "A team directory with individual agent pages", "Lead-generation landing pages and forms", "A custom mega menu and site-wide footer", "A redesign and new site build, currently in progress"],
    services: ["Website design", "SEO content"],
    tags: ["Website", "Content"],
    art: "lotus",
    publishedAt: "2026-11-17",
  },
  {
    slug: "ratesheet-rate-comparison",
    client: "Ratesheet.ca",
    title: "Ratesheet.ca: a Canadian rate-comparison platform",
    category: "Financial comparison",
    summary: "A Canadian rate-comparison site for mortgages, loans, credit cards and savings, with calculators and guides.",
    challenge: "Canadians comparing mortgages, loans, cards and savings products need clear side-by-side information, organised by product and province, from a source they can trust.",
    solution: "iToolPro built Ratesheet.ca, an iToolPro company, as a rate-comparison platform covering mortgages, private lending, personal, auto and business loans, credit cards, banking and investment accounts, with a guide section alongside.",
    delivered: ["Best fixed and variable mortgage rate pages, with provincial pages for Alberta, British Columbia, Ontario and Quebec", "Mortgage calculators: payment, land transfer tax, affordability, closing costs and debt service", "Private mortgage, personal loan, auto loan and business loan pages", "Credit card comparisons by card type, issuer, network and reward type", "Banking and investment pages covering savings, RRSPs, TFSAs, GICs and brokerages", "A guide and article section"],
    services: ["Platform development", "SEO and AEO content", "Calculators"],
    tags: ["Platform", "Calculators", "Content"],
    art: "ratesheet",
    url: "https://ratesheet.ca",
    publishedAt: "2026-12-01",
  },
  {
    slug: "plangenius-comparison-platform",
    client: "PlanGenius.ca",
    title: "PlanGenius.ca: a telecom comparison platform",
    category: "Telecom comparison",
    summary: "A Canadian internet and mobile plan comparison platform, built and operated by iToolPro.",
    challenge: "Canadians struggle to compare internet and mobile plans across providers, and the information changes constantly.",
    solution: "iToolPro built and operates PlanGenius.ca, a free comparison site for Canadian mobile and home internet plans, with side-by-side comparisons, carrier directories, free tools, city guides and an annual awards programme.",
    delivered: ["Mobile and internet plan comparison, grouped by use case such as unlimited data, prepaid, family, student, BYOD and rural", "Carrier and provider directories with A to Z indexes", "Free tools: data usage estimator, speed-fit analyzer, Wi-Fi coverage visualizer, speed test and address availability checker", "City and rural internet guides across Canada", "Carrier reviews and head-to-head comparisons", "A deals section and an annual awards programme with a reader survey and provider submissions", "Clear affiliate disclosure"],
    services: ["Platform development", "SEO and AEO content", "Custom software"],
    tags: ["Platform", "SEO and AEO"],
    art: "plangenius",
    url: "https://plangenius.ca",
    publishedAt: "2026-12-04",
  },
  {
    slug: "manageairbnb-management-site",
    client: "ManageAirbnb.ca",
    title: "ManageAirbnb.ca: a lead-generation site for short-term rental management",
    category: "Short-term rentals",
    summary: "A lead-generation site for a boutique Airbnb management company, with a free rental analysis form.",
    challenge: "A boutique short-term rental manager needed a site that qualifies property owners, explains its fees transparently and turns visitors into rental analysis requests.",
    solution: "iToolPro built a conversion-focused site for a full-service Airbnb management company serving Toronto, Mississauga and Oakville, with a free rental analysis form, a four-step process, clear pricing and a published qualification standard.",
    delivered: ["A free rental analysis request form", "Service pages covering listing optimisation, dynamic pricing, guest communication, cleaning and licensing guidance", "A pricing page with a comparison table against typical industry terms", "A who-we-work-with page that sets out property eligibility", "Area pages for Toronto, Mississauga and Oakville", "A four-step owner process, FAQ, blog and newsletter signup"],
    services: ["Website design", "Lead generation"],
    tags: ["Website", "Lead generation"],
    art: "airbnb",
    url: "https://manageairbnb.ca",
    publishedAt: "2026-11-24",
  },
  {
    slug: "roofup-real-estate-portal",
    client: "Roofup.ca",
    title: "Roofup.ca: an Ontario real estate portal",
    category: "Real estate",
    summary: "An Ontario real estate portal for home search, sold prices and rentals, with mortgage and school tools.",
    challenge: "Buyers, sellers and renters in Ontario need a single place to search listings, check sold prices and compare options.",
    solution: "iToolPro built Roofup.ca as an Ontario real estate portal with MLS listing search, sold and rental price data, browse pages across the GTA, and supporting tools such as a mortgage rate comparison and a school finder.",
    delivered: ["Search for homes for sale, rentals, commercial, land and new homes", "Filters by home type, and search by city, neighbourhood, school or MLS number", "Sold, sold-land and rental price pages with average sale and lease prices by city", "Browse pages for condos and townhouses across the GTA, Durham and Halton", "Pages for properties near subway and LRT lines, open houses and power of sale listings", "Mortgage rate comparison, school finder and a guide section"],
    services: ["Platform development", "Real estate"],
    tags: ["Platform", "Real estate"],
    art: "roofup",
    url: "https://roofup.ca",
    publishedAt: "2026-12-04",
  },
  {
    slug: "buy-on-baltic-book-site",
    client: "Buy on Baltic",
    title: "Buy on Baltic: a launch site for a rental-property investing book",
    category: "Publishing",
    summary: "A launch site for a book on building wealth through rental properties, with a free-download lead magnet.",
    challenge: "An author needed a launch site that explains the book clearly, builds credibility and captures readers through a free download.",
    solution: "iToolPro built a focused launch site for Rich Spence's book, A Playbook to Building Wealth Through Rental Properties, organised around the book's three parts: Find It, Fund It and Manage It.",
    delivered: ["A home page presenting the Find It, Fund It and Manage It playbook", "An About the Book page and a full author biography", "A free sample download, a PDF of 10 major mistakes to avoid, as a lead magnet", "Social sharing and search metadata"],
    services: ["Website design", "Lead generation"],
    tags: ["Website", "Lead generation"],
    art: "baltic",
    url: "https://buyonbaltic.com",
    publishedAt: "2026-05-05",
  },
];

import postsData from "./posts.json";
import articlesData from "./articles.json";

export type Post = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  html: string;
};

// Posts migrated from the old WordPress blog. Used until/unless Sanity has posts.
export const posts: Post[] = [...(articlesData as Post[]), ...(postsData as Post[])];
