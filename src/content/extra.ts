import type { Faq } from "./data";

export type Section = { h: string; p: string[] };
export type Extra = { sections: Section[]; faqs: Faq[] };

// Extra long-form content for each service page. Written to answer the questions
// buyers actually ask, in plain language, with no invented statistics.
export const serviceExtras: Record<string, Extra> = {
  "ai-automation-and-agents": {
    sections: [
      {
        h: "How a custom AI agent differs from a chatbot or a simple automation",
        p: [
          "A chatbot answers questions. A rules-based automation, such as a Zapier or Power Automate flow, moves data from one place to another when a trigger fires. An AI agent sits between the two: it can read unstructured input such as an email, a PDF or a free-text form, decide what the input means, choose from a set of approved actions and carry them out across several systems.",
          "That flexibility is also the risk. An agent that can act needs boundaries. Every agent we build has an explicit list of the tools it may use, the data it may read and write, the actions that always need a person's approval, and a log of everything it did so your team can audit it later.",
        ],
      },
      {
        h: "What we connect agents to",
        p: [
          "Most of the value comes from integration. We connect agents to CRMs and lead systems, email and calendars, document stores, spreadsheets, databases, internal APIs and the line-of-business software your team already works in. Where a system has no API, we look for a safe alternative such as a managed export or a scheduled data feed rather than screen-scraping a login.",
          "For regulated businesses such as mortgage brokerages and lenders, we design around the rules that apply to client information, so personal and financial data is minimised, access is limited and the agent's decisions can be explained.",
        ],
      },
      {
        h: "A practical way to start",
        p: [
          "We recommend starting with one well-defined job that is repetitive, high volume and easy to check, such as qualifying inbound enquiries, checking a document package for completeness or preparing a weekly report. We build a working prototype on your own data, measure how it performs against what your team does today, and only then extend it. This keeps the first investment small and gives you evidence before you commit to a wider rollout.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between an AI agent and a chatbot?", a: "A chatbot mainly answers questions in a conversation. An AI agent can also take actions: it reads information, decides what to do and updates your systems, within limits you define and with approval steps where you want them." },
      { q: "What tasks are best suited to an AI agent?", a: "Tasks that are repetitive, high volume and involve reading or writing text work well: qualifying enquiries, sorting and replying to email, checking documents, updating a CRM, preparing reports and answering staff questions from internal policies." },
      { q: "How long does it take to build a custom AI agent?", a: "A focused first agent can usually reach a working prototype quickly, and a production version follows once it has been tested on your real data and security reviewed. The timeline depends on the number of systems it connects to and the approval steps required." },
      { q: "Can AI agents be used safely in regulated industries like mortgage and finance?", a: "Yes, with the right design. We limit the data an agent can see, keep a person in the loop for decisions that matter, log every action and review security and privacy before launch. You remain responsible for your compliance obligations, and we build to support them." },
      { q: "Do you build on OpenAI, Anthropic or other models?", a: "We choose the model that fits the job, the data sensitivity and the budget, and design the system so the model can be changed later without rebuilding the whole application." },
    ],
  },
  "custom-ai-applications": {
    sections: [
      {
        h: "Why build a custom AI application instead of using a general tool",
        p: [
          "General AI assistants know a lot about the world and nothing about your business. A custom AI application is grounded in your own documents, products, terminology and rules, so its answers reflect how your organisation actually works. It can also be placed inside your own website or software, with your branding, your login and your data controls.",
          "Custom applications are the right choice when the same type of question or document comes up again and again, when answers must be consistent and traceable to a source, or when the tool must capture leads or data in a specific format.",
        ],
      },
      {
        h: "Retrieval, calculators and document intelligence",
        p: [
          "Three patterns cover most of what businesses ask us for. First, retrieval-based assistants that answer from your own library of documents and cite where each answer came from. Second, AI-assisted calculators and guided tools that walk a visitor to a clear answer and capture an enquiry. Third, document intelligence that reads, classifies and checks large volumes of files.",
          "We have built calculator-driven platforms for mortgage and insurance clients, including mortgage payment, affordability and insurance premium calculators, so we understand the accuracy, disclaimers and bilingual requirements these tools carry.",
        ],
      },
      {
        h: "Quality, accuracy and evaluation",
        p: [
          "An AI application is only useful if you can trust it. We build test sets from real questions and documents, measure accuracy before launch, set the application to say when it does not know, and monitor answers after launch so quality can be improved over time.",
        ],
      },
    ],
    faqs: [
      { q: "What is a custom AI application?", a: "It is software built for your organisation that uses AI to do a specific job, such as answering questions from your documents, guiding customers through a calculator or checking files. It is shaped around your data, terminology and workflow rather than being a generic tool." },
      { q: "Can an AI application answer questions using only our own documents?", a: "Yes. Retrieval-based designs answer from a library of your approved documents and show the source for each answer, which keeps responses consistent and checkable." },
      { q: "How do you keep a custom AI application accurate?", a: "We create test questions from real use, measure accuracy before launch, instruct the application to decline when it is unsure, and review its answers after launch so it keeps improving." },
      { q: "Can the application be embedded in our website?", a: "Yes. We can embed tools and assistants directly in your site or software, in English and French where needed, matched to your brand." },
      { q: "Who owns the application and the data?", a: "Your data stays yours. We agree ownership of the code and hosting arrangements at the start of the project so there are no surprises." },
    ],
  },
  "enterprise-software": {
    sections: [
      {
        h: "When a business outgrows spreadsheets and off-the-shelf tools",
        p: [
          "Most custom software projects begin with a spreadsheet that has become critical, a process that lives in one person's head, or a set of tools that do not talk to each other. The signs are familiar: duplicate data entry, reports that take days to assemble, approvals that stall in email and no single view of the customer or the file.",
          "Enterprise software replaces that patchwork with a purpose-built platform: portals for clients and staff, dashboards for managers, workflow and approvals, and integrations that keep data consistent across systems.",
        ],
      },
      {
        h: "How we approach enterprise builds",
        p: [
          "We work in short, visible stages. We start by mapping the process and the people involved, agree a first release that delivers value quickly, and then extend it. Each release is tested, security reviewed and documented, with role-based access, audit trails and backups designed in from the beginning rather than added at the end.",
          "We build on mainstream, well-supported technology such as TypeScript, React and Next.js, with cloud hosting and managed databases, so your software is maintainable by any competent team in future and not locked to one vendor.",
        ],
      },
      {
        h: "Integration, migration and long-term support",
        p: [
          "New software has to coexist with what you already run. We integrate with CRMs, accounting and payment systems, identity providers and third-party APIs, and plan data migration carefully so history is preserved. After launch we provide monitoring, updates and support, and continue to improve the platform as your business changes.",
        ],
      },
    ],
    faqs: [
      { q: "What is custom enterprise software?", a: "It is business software designed and built around your organisation's processes, rather than bought off the shelf. Examples include client portals, internal dashboards, workflow and approval systems, and platforms that connect several existing systems." },
      { q: "When should we build custom software instead of buying a product?", a: "Build when your process is a source of advantage or does not fit any product, when you are paying for many tools that do not integrate, or when spreadsheets and manual steps are creating errors and delays. Buy when a mature product already does the job well." },
      { q: "What technology do you build enterprise software with?", a: "We use mainstream technology such as TypeScript, React and Next.js with managed cloud hosting and databases, chosen to be secure, maintainable and easy for other teams to take over." },
      { q: "How do you handle security and access control?", a: "We design role-based access, audit logging, encryption and backups into the platform from the start and review security before each release." },
      { q: "Do you provide support after launch?", a: "Yes. We offer monitoring, maintenance, updates and continued development after launch." },
    ],
  },
  "mobile-app-development": {
    sections: [
      {
        h: "Native, cross-platform or progressive web app",
        p: [
          "The right approach depends on what the app must do. Cross-platform frameworks such as React Native let us build one codebase that runs on both iOS and Android, which suits most business apps and keeps cost and maintenance down. Fully native development is worth it when you need the very latest platform features or the highest performance. A progressive web app can be the fastest route when users mainly need access through a browser.",
          "We recommend one of these after understanding your users, your budget and how the app fits with your website and back-end systems.",
        ],
      },
      {
        h: "From prototype to App Store and Google Play",
        p: [
          "We begin with a clickable prototype so your team and real users can test the flow before engineering starts. We then build, test on real devices, connect the app to your back end and handle submission to the Apple App Store and Google Play, including the privacy disclosures and review requirements each store enforces.",
          "Apps often need a secure API, user accounts, push notifications, offline behaviour and analytics. We design these with the rest of your platform so the app and your website or portal share the same data and rules.",
        ],
      },
      {
        h: "Apps that connect to AI and your business systems",
        p: [
          "Mobile is a natural home for AI features such as document capture, voice input and assistants that answer from your data. We build apps for field teams, clients and customers that connect securely to your CRM, portal or custom software, so people can do their work from a phone without duplicating data.",
        ],
      },
    ],
    faqs: [
      { q: "Should we build a native app or a cross-platform app?", a: "For most business apps a cross-platform approach such as React Native delivers iOS and Android from one codebase at lower cost. Native is better when you need maximum performance or the newest platform-specific features." },
      { q: "How long does it take to develop a mobile app?", a: "It depends on scope. A focused first version with a small set of features can be delivered much faster than a large, multi-role platform. We agree a first release that delivers value, then extend it." },
      { q: "Do you handle App Store and Google Play submission?", a: "Yes. We prepare the listing, privacy information and builds and manage the submission and review process for both stores." },
      { q: "Can the app connect to our existing systems?", a: "Yes. We build or extend secure APIs so the app shares data with your CRM, website, portal or custom software." },
      { q: "Can you add AI features to a mobile app?", a: "Yes. Common examples are document scanning and extraction, voice input and assistants that answer from your own information." },
    ],
  },
  cybersecurity: {
    sections: [
      {
        h: "Why AI and custom software need their own security review",
        p: [
          "Every new application widens your attack surface, and AI adds new categories of risk: prompt injection, where hostile text in an email or web page tries to take over an agent; data leakage through prompts and logs; and over-permissioned integrations that let a mistake spread across systems. Traditional security checklists do not cover these on their own.",
          "We review AI agents, custom applications and websites against both the established web and application risks and the newer AI-specific ones, then fix what we find.",
        ],
      },
      {
        h: "What a security review covers",
        p: [
          "A typical review looks at authentication and access control, the handling of personal and financial data, secrets and API key management, third-party dependencies, input validation, logging and monitoring, backups and recovery, and the configuration of your hosting and domains. For AI systems we add prompt and tool permissions, data flows to model providers and how the system behaves when given hostile input.",
          "You receive a prioritised written report in plain language, with the issues that matter most listed first and clear steps to resolve them. We can carry out the fixes or support your own team.",
        ],
      },
      {
        h: "Hardening and ongoing protection",
        p: [
          "Security is not a one-off. We help put in place multi-factor authentication, least-privilege access, patching routines, backups that have actually been tested and monitoring that alerts the right person. For organisations that handle sensitive client information, we help document these controls so they are easier to explain to partners, lenders and auditors.",
        ],
      },
    ],
    faqs: [
      { q: "What is prompt injection and why does it matter for AI agents?", a: "Prompt injection is when text in an email, document or web page is crafted to instruct an AI agent to do something you did not intend. Agents that can take actions need strict permissions and approval steps so a hostile message cannot cause harm." },
      { q: "What does a security review of a website or application include?", a: "It examines access control, data handling, secrets, dependencies, input validation, logging, backups and hosting configuration, and delivers a prioritised report with practical fixes." },
      { q: "Do you secure AI tools that we already use?", a: "Yes. We can review how AI tools are connected to your data and systems, check the permissions they hold and recommend changes." },
      { q: "Can you help us protect client data?", a: "We help you minimise the data collected, restrict access, encrypt and back it up, and document the controls. Compliance obligations remain yours, and we design to support them." },
      { q: "Is a security review a one-time service?", a: "A review gives you a baseline. We recommend repeating it after major changes and offer ongoing monitoring and maintenance." },
    ],
  },
  "website-design-and-development": {
    sections: [
      {
        h: "Websites built to be found by search engines and AI assistants",
        p: [
          "A website now has to work for two kinds of reader. People still use search engines, and increasingly they ask AI assistants such as ChatGPT, Gemini, Perplexity and Claude for recommendations. Both rely on clear structure: one topic per page, descriptive headings, direct answers to real questions, fast loading and machine-readable markup that states exactly what each page is about.",
          "Every site we build includes technical SEO as standard: clean URLs, canonical tags, XML sitemaps, schema.org structured data, optimised images, a logical internal-link structure and Core Web Vitals performance tuning.",
        ],
      },
      {
        h: "Answer engine optimisation (AEO) explained",
        p: [
          "Answer engine optimisation is the practice of structuring content so that AI-driven search can understand it, trust it and quote it. In practice it means answering the question in the first sentences of a page, using FAQ sections written in natural language, marking up the page with structured data, naming your organisation and credentials clearly and keeping facts accurate and up to date. It builds on, and does not replace, good traditional SEO.",
          "No one can guarantee a ranking or a citation. What we can do is build the technical foundation correctly and publish content that deserves to be found.",
        ],
      },
      {
        h: "Design, content and conversion",
        p: [
          "Traffic only matters if it turns into enquiries. We design for clarity and trust, with calculators, forms and booking links placed where they help, and we measure what happens so improvements are based on evidence. We have built lead-generation sites, comparison platforms and content-rich websites in mortgage, real estate, telecom and short-term rentals.",
        ],
      },
    ],
    faqs: [
      { q: "What is answer engine optimisation (AEO)?", a: "AEO is the practice of structuring website content so AI assistants and answer engines can understand and cite it. It uses direct answers, FAQ sections, structured data and clear authorship alongside traditional SEO." },
      { q: "What is the difference between SEO and AEO?", a: "SEO aims to rank pages in traditional search results. AEO aims to have your content quoted in AI-generated answers. The foundations overlap: fast, well-structured pages with accurate, helpful content." },
      { q: "Can you guarantee first-page rankings?", a: "No one honestly can. Rankings depend on competition, content quality, links and search engine changes. We build the technical and content foundation correctly and track the results." },
      { q: "Do you build on WordPress or custom frameworks?", a: "Both. We build and maintain WordPress sites and also build custom sites in modern frameworks such as Next.js, depending on your needs and who will manage content." },
      { q: "Will you migrate my existing site without losing rankings?", a: "Yes. We map every existing URL, set up permanent redirects, preserve titles and content that perform well and monitor search results after launch." },
    ],
  },
};

export type Industry = {
  slug: string;
  title: string;
  h1: string;
  summary: string;
  answer: string;
  sections: Section[];
  faqs: Faq[];
  services: string[];
  cases: string[];
};

export const industries: Industry[] = [
  {
    slug: "mortgage-software-development",
    title: "Mortgage software development in Canada",
    h1: "Mortgage software and AI for Canadian brokers, lenders and insurers.",
    summary: "Custom mortgage software, calculators, AI agents and lead-generation websites for Canadian brokerages, lenders and mortgage insurers, built by a team with two decades in the industry.",
    answer: "Mortgage software development is the design and build of calculators, client portals, lead-generation websites and AI tools for mortgage brokers, lenders and insurers. iToolPro has served the Canadian mortgage industry for 20 years and has built calculators for a national mortgage insurer, a full mortgage brokerage platform and a mortgage rate-comparison site.",
    sections: [
      {
        h: "What mortgage businesses need from software",
        p: [
          "Mortgage work combines regulation, calculation and relationships. Brokers and lenders need accurate calculators that clients trust, websites that turn searches into qualified enquiries, back-office tools that reduce re-keying, and a way to respond quickly to every lead. Mortgage insurers need clear tools their partners and borrowers can use directly on the web, in both English and French.",
          "Because iToolPro's founder holds mortgage and real estate licences in Ontario, we understand disclosures, the difference between a quote and an approval, and the care needed when software touches client financial information.",
        ],
      },
      {
        h: "Calculators and tools we build",
        p: [
          "Mortgage payment, affordability, renewal, penalty, closing-cost, land transfer tax, insurance premium and debt-consolidation calculators are the foundation of most mortgage websites. Done well, they answer a question honestly, set expectations with proper disclaimers and lead to a conversation with a broker. We have built these for mortgage clients, including three calculators embedded on the website of a national mortgage insurer.",
        ],
      },
      {
        h: "Mortgage websites that rank and generate leads",
        p: [
          "Mortgage is a competitive search market. Winning takes depth: pages for each product and borrower type, rate pages by term and city, guides that answer real questions, and clean technical SEO. We build and maintain mortgage sites with these structures, including a full Ontario brokerage platform with more than twenty product pages and a library of guides.",
        ],
      },
      {
        h: "AI agents for mortgage teams",
        p: [
          "AI can respond to enquiries immediately, check that a document package is complete, summarise client conversations for the file and keep the CRM current. We design these agents so a licensed professional approves anything that affects advice, and so client data is handled with care.",
        ],
      },
    ],
    faqs: [
      { q: "What is mortgage software development?", a: "It is the design and build of software for the mortgage industry: calculators, websites, client portals, CRMs, workflow tools and AI assistants for brokers, lenders and insurers." },
      { q: "Can you build mortgage calculators for our website?", a: "Yes. We build payment, affordability, renewal, penalty, closing-cost, premium and other calculators, in English and French, with appropriate disclaimers and lead capture." },
      { q: "Do you work with mortgage brokers in Canada?", a: "Yes. We have built websites and tools for mortgage brokerages, a national mortgage insurer and a rate-comparison platform." },
      { q: "Can AI be used in a regulated mortgage business?", a: "Yes, with controls. We keep licensed professionals in the loop for advice, limit the data AI can access and log its actions. Your compliance obligations remain yours." },
      { q: "Can you build a mortgage website that ranks in Google?", a: "We build the technical and content foundation for ranking, including product pages, rate pages, guides and structured data. No one can guarantee a specific position." },
    ],
    services: ["custom-ai-applications", "ai-automation-and-agents", "website-design-and-development"],
    cases: ["canada-guaranty-ppi-calculator", "mortgedge-mortgage-platform", "ratesheet-rate-comparison", "lotus-loans-and-mortgages"],
  },
  {
    slug: "real-estate-technology",
    title: "Real estate technology and websites in Canada",
    h1: "Real estate technology, portals and AI for Canadian agents and operators.",
    summary: "Real estate portals, listing search, market data pages, short-term rental platforms and AI tools for Canadian agents, brokerages and property operators.",
    answer: "Real estate technology covers the websites, portals and tools that help agents, brokerages and property operators attract clients and run their business. iToolPro has built an Ontario real estate portal with MLS listing search and sold-price data, and a lead-generation site for a short-term rental management company.",
    sections: [
      {
        h: "Portals, listing search and market data",
        p: [
          "Buyers and sellers want one place to search listings, check what homes sold for and understand a neighbourhood. We build portals with search by city, neighbourhood and property type, sold and rental price pages, city market summaries and supporting tools such as mortgage rate comparisons and school finders, using data from approved sources.",
        ],
      },
      {
        h: "Lead generation for agents and brokerages",
        p: [
          "A real estate website succeeds when it captures the right enquiry at the right moment. That takes fast pages, clear calls to action, local content for each area and forms that go straight to your CRM. We build those and connect them to follow-up automation so no enquiry waits.",
        ],
      },
      {
        h: "Short-term rental and property management",
        p: [
          "Property operators need sites that qualify owners, explain fees clearly and capture rental analysis requests. We built such a site for a Toronto-area Airbnb management company, with service pages, area pages, a pricing comparison and a free analysis form, and we understand the licensing questions owners ask.",
        ],
      },
    ],
    faqs: [
      { q: "Can you build a real estate website with MLS listings?", a: "Yes, where the data licence allows it. We have built an Ontario portal with listing search, sold prices and city market pages." },
      { q: "Can you build a website for an Airbnb or short-term rental management company?", a: "Yes. We have built a lead-generation site with service, pricing and area pages and a free rental analysis form." },
      { q: "How do real estate websites generate leads?", a: "Through fast, locally relevant pages, clear calls to action, calculators and tools that help visitors, and forms connected to your CRM with prompt follow-up." },
      { q: "Can AI help a real estate team?", a: "AI can answer enquiries around the clock, prepare market briefings and keep the CRM updated, with the agent approving anything that matters." },
    ],
    services: ["website-design-and-development", "enterprise-software", "ai-automation-and-agents"],
    cases: ["roofup-real-estate-portal", "manageairbnb-management-site"],
  },
  {
    slug: "financial-services-ai",
    title: "AI and software for financial services in Canada",
    h1: "AI, comparison platforms and software for Canadian financial services.",
    summary: "Rate-comparison platforms, calculators, AI agents and secure software for Canadian financial, insurance and fintech organisations.",
    answer: "AI and software for financial services means building secure tools such as comparison platforms, calculators, client portals and AI agents for banks, lenders, insurers and fintech companies. iToolPro has built and operates comparison platforms for mortgages, loans, credit cards and telecom plans in Canada.",
    sections: [
      {
        h: "Comparison platforms and content at scale",
        p: [
          "Comparison sites help people choose between products, and they depend on structure: consistent data, clear methodology, honest disclosure of how the site is paid and content that answers each question thoroughly. iToolPro builds and operates such platforms, including a rate-comparison site covering mortgages, loans, credit cards and savings.",
        ],
      },
      {
        h: "Secure, explainable software",
        p: [
          "Financial organisations need software with strong access control, audit trails and clear data handling. We design these in, review security before launch and document how the system works so it can be explained to partners and auditors.",
        ],
      },
      {
        h: "AI where it helps, people where it matters",
        p: [
          "In financial services, AI is best used to prepare, check and summarise, with licensed people making decisions. We build agents and applications on that principle, with approvals, logging and limits on the data they can access.",
        ],
      },
    ],
    faqs: [
      { q: "Can you build a financial comparison website?", a: "Yes. We build and operate comparison platforms with structured product data, calculators, guides and clear disclosure." },
      { q: "Is AI safe to use with financial data?", a: "It can be, with the right controls: minimal data access, human approval for decisions, logging and a security review before launch." },
      { q: "Do you build software for insurers?", a: "Yes. We have built calculators for a national mortgage insurer, embedded on its own site in English and French." },
    ],
    services: ["custom-ai-applications", "enterprise-software", "cybersecurity"],
    cases: ["ratesheet-rate-comparison", "plangenius-comparison-platform", "canada-guaranty-ppi-calculator"],
  },
];
