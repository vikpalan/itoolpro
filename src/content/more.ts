import type { Faq } from "./data";
import type { Section } from "./extra";

type More = { sections: Section[]; faqs: Faq[] };

// Deeper long-form content for landing pages. Keyed by page slug.
// Written for people and for search and AI engines: specific, answer-first, no invented statistics.
export const more: Record<string, More> = {
  "mortgage-website-design": {
    sections: [
      {
        h: "Why mortgage websites win or lose on search",
        p: [
          "Mortgage is one of the most competitive categories on the web. Banks, large brokerages, comparison sites and thousands of individual brokers all want the same searches. Google also treats mortgage content as a topic where accuracy and trust matter most, so it looks for clear signs of who is behind the advice: a named, licensed professional, accurate and current information, and a site that other reputable sites link to.",
          "That is why a template site with a handful of generic pages rarely ranks. The sites that do well are deep. They have a page for each product and each type of borrower, rate information organised by term and by city, guides that answer the questions real borrowers ask, and calculators people actually use. We build mortgage websites with that structure from day one.",
        ],
      },
      {
        h: "The pages every mortgage website should have",
        p: ["Each page should target one clear topic and one clear audience. A strong mortgage broker or lender website normally includes:"],
        list: [
          "Home page that explains who you serve, where, and how to start",
          "Purchase mortgage and first-time home buyer pages",
          "Mortgage renewal and refinance pages",
          "Self-employed and commission-income mortgage pages",
          "Newcomer to Canada mortgage page",
          "Bad credit, private mortgage and alternative lending pages",
          "Reverse mortgage, home equity loan and HELOC pages",
          "Investment, rental and construction mortgage pages",
          "Current mortgage rates by term, with a rates page for each major city you serve",
          "Mortgage calculators and a guides library",
          "About page and individual broker profiles that show licence details",
          "Reviews, testimonials and a clear contact and booking page",
        ],
        after: ["Each product page explains who it is for, how the process works, what documents are typically needed, the common questions and the next step. That depth is what lets a page earn a ranking and be quoted by AI assistants."],
      },
      {
        h: "Calculators that earn links and leads",
        p: ["Calculators are the most effective assets on a mortgage site because they answer a question immediately, attract links and give you a natural moment to start a conversation. The set we recommend most often:"],
        list: [
          "Mortgage payment calculator, with every payment frequency from monthly to accelerated weekly",
          "Mortgage affordability and required income calculators",
          "Mortgage renewal and mortgage penalty calculators",
          "Closing costs and land transfer tax calculators",
          "Mortgage insurance premium calculator",
          "Debt consolidation and refinance versus HELOC calculators",
          "Rent versus buy calculator",
        ],
        after: ["Canadian mortgage maths has its own conventions, such as semi-annual compounding for fixed-rate mortgages, so each calculator is tested against known examples and shows its assumptions and disclaimers. We have built calculators for a national mortgage insurer and for brokerage sites."],
      },
      {
        h: "Local SEO for mortgage brokers",
        p: [
          "Many borrowers search with a place in mind, such as a city or a neighbourhood. Local visibility comes from a complete and consistent Google Business Profile, accurate name, address and phone details across the web, genuine client reviews and city pages that contain real local information rather than the same text with the city name swapped.",
          "We structure city and service-area pages so each one earns its place: current local rate context, the neighbourhoods and property types you actually see, local closing costs such as land transfer tax rules where relevant, and clear next steps. Doorway pages that repeat the same copy are avoided because search engines discount them.",
        ],
      },
      {
        h: "Answer engine optimization for mortgage brokers",
        p: [
          "People now ask ChatGPT, Gemini, Perplexity and Google's AI answers questions such as which mortgage broker to use or how a mortgage penalty is calculated. To be a source for those answers, your site needs direct, accurate answers near the top of each page, FAQ sections written in natural language, structured data that states what each page is, and clear, consistent information about you and your licences across the web.",
          "We build all of this in. You can read more in our guide on whether AI is recommending you as a mortgage broker, and in our article on what answer engine optimization is. No one can guarantee that an AI assistant will name you, but a well-structured, trustworthy site gives you the best chance.",
        ],
      },
      {
        h: "Compliance, licensing and trust signals",
        p: [
          "Mortgage advertising is regulated. In Ontario, brokerages and agents are licensed through FSRA, and licence details are expected to appear in advertising and on websites. Other provinces have their own regulators and rules. We build the site so licence numbers, brokerage details and required disclaimers are shown consistently in the header, footer and on rate and calculator pages, and are simple for you to update. Your brokerage remains responsible for compliance, and we recommend you check current guidance from your regulator.",
          "Beyond compliance, trust signals matter to both visitors and search engines: named brokers with photos and credentials, honest explanations of how brokers are paid, accurate rates with dates, client reviews and a clear privacy policy.",
        ],
      },
      {
        h: "Speed, mobile and accessibility",
        p: [
          "A large share of mortgage searches happen on phones, often while someone is looking at a property. We build for speed and mobile first: optimised images, clean code, and layouts that make calculators and forms easy to use with one hand. We also build to accessibility standards so every visitor, including those using screen readers or keyboards, can use the site. Fast, accessible sites tend to convert better and are favoured by search engines.",
        ],
      },
      {
        h: "Forms, CRM and speed to lead",
        p: [
          "A visitor who submits an enquiry is usually talking to several brokers. The first to respond often wins. We connect your forms, calculators and booking links to your CRM and email so every enquiry reaches the right broker immediately, and we can add an AI agent that acknowledges the enquiry, asks the standard questions and books a call, with a licensed professional approving anything that involves advice. See our AI agents and automation service.",
        ],
      },
      {
        h: "Our process",
        p: [
          "We start with your market, your products and your competitors. We then plan the site structure and keyword map, write or edit the content, design and build the site, set up redirects from your old URLs so you keep your rankings, launch, and measure results in Google Search Console. After launch we can maintain the site, publish new guides and keep rates and calculators current.",
        ],
      },
    ],
    faqs: [
      { q: "How much does a mortgage website cost?", a: "The cost depends on the number of pages, the calculators and tools you need, whether content is written for you and what integrations are required. Book a short call and we will give you a clear estimate based on your goals." },
      { q: "How long does it take to build a mortgage website?", a: "A focused site can be built in a matter of weeks, while a larger platform with many product pages and calculators takes longer. We plan a first release that goes live quickly, then keep adding content." },
      { q: "How do I get my mortgage website to rank on Google?", a: "Build depth: a page for each product and borrower type, rate and city pages, helpful guides and calculators. Add trust signals, fast performance and good technical SEO, then earn links and reviews. Results take months, and no one can guarantee a position." },
      { q: "What should a mortgage broker website include for compliance?", a: "Licence details, brokerage information, required disclaimers and a privacy policy, shown consistently. Check current guidance from your provincial regulator, since rules differ by province." },
      { q: "Can you write the content for my mortgage website?", a: "Yes. We can write product pages, guides and FAQs in plain language, for your licensed professionals to review and approve." },
      { q: "Can I update the website myself?", a: "Yes. We can build on WordPress or a modern framework with a content management system so your team can update pages, rates and posts without a developer." },
      { q: "Will you move my existing mortgage website without losing rankings?", a: "Yes. We map every existing URL, redirect it permanently to its closest new page, keep the content that performs and monitor search results after launch." },
      { q: "Do you build mortgage websites outside Ontario?", a: "Yes. We build for brokers and lenders across Canada and tailor content and disclosures to each province." },
    ],
  },

  "mortgage-brokerage-websites": {
    sections: [
      {
        h: "What a brokerage website must do differently",
        p: ["A brokerage site has a harder job than an individual broker's site. It has to present one trusted brand, give each broker a credible individual presence, rank for product and location searches, and route every enquiry to the right person without delay. When any of those fails, leads are lost or brokers end up competing with their own firm's website."]
      },
      {
        h: "Agent pages and team directories",
        p: ["Individual agent pages let each broker be found by name and showcase their licence details, languages spoken, specialities and reviews. A team directory makes it easy for visitors to choose a broker or be matched to one. We build agent pages with a consistent template so every broker looks credible, and so the firm can add new brokers in minutes without a developer."],
        list: ["Photo, name, title and licence details", "Specialities such as first-time buyers, self-employed, newcomers or investors", "Languages spoken and areas served", "Reviews and a personal booking link", "Structured data so each page is clearly understood by search engines"],
      },
      {
        h: "A shared content engine for the whole firm",
        p: ["The most efficient way for a brokerage to build search visibility is a shared library of product pages, guides, rate pages and calculators that every broker benefits from. One strong page about self-employed mortgages helps every broker who serves that market. We design the content structure so pages can be added by category and city, and linked together so authority builds across the site.", "For a Canadian brokerage we typically build product pages for purchase, renewal, refinance, reverse mortgages, private lending and investment properties, plus rate pages by term and city and a guides section covering the questions borrowers ask most."],
      },
      {
        h: "Lead routing and CRM integration",
        p: ["Enquiries should reach the right person automatically. We route by product, city, language or broker request, notify the broker immediately and record the lead in your CRM. For firms that want faster first response, an AI agent can acknowledge each enquiry, gather the standard details and propose call times, with brokers staying in control of any advice. See our work with a brokerage site that includes individual agent pages and in-depth reverse mortgage content."],
      },
      {
        h: "Menus, navigation and licence display",
        p: ["With many products and brokers, navigation matters. We design mega menus and footers that let visitors find products, rates, calculators and brokers quickly, and that show brokerage and licence details consistently on every page, which supports both compliance and trust."],
      },
      {
        h: "Brand, security and maintenance",
        p: ["Brokerage sites handle sensitive enquiries, so we apply security best practices: hardened hosting, secure forms, limited access and regular updates. We can also maintain the site, add new broker pages, publish content and keep rates and calculators current as part of an ongoing arrangement."],
      },
    ],
    faqs: [
      { q: "Can each broker have their own page and booking link?", a: "Yes. Each broker can have a profile page with their licence details, specialities and a personal booking link, built from a consistent template." },
      { q: "How do you stop brokers competing for the same leads?", a: "By routing enquiries using clear rules, such as product, city, language or a specific broker request, and recording every lead in your CRM." },
      { q: "Can we add new brokers ourselves?", a: "Yes. We set up the template and content management so your team can add and edit broker pages without a developer." },
      { q: "Can the website show different content for different provinces?", a: "Yes. We can tailor product, rate and compliance content by province and city." },
      { q: "Do you build brokerage websites on WordPress?", a: "Yes, and on modern frameworks such as Next.js. We recommend the approach that best suits your team and goals." },
      { q: "Can you migrate our existing brokerage website?", a: "Yes. We redirect every existing URL to its closest new page so you keep your search visibility." },
    ],
  },

  "real-estate-website-design": {
    sections: [
      {
        h: "What buyers, sellers and renters expect",
        p: ["People searching for property want fast, accurate and easy-to-use sites. Buyers expect a good search with filters, large photos and clear price information. Sellers want to know what their home might sell for and who can help. Renters want current availability. A real estate website succeeds when it makes each of those journeys quick, then captures an enquiry at the right moment."],
      },
      {
        h: "Listing search and MLS data",
        p: ["Where a board's data licence allows it, we integrate listing search with filters for city, neighbourhood, property type, price, bedrooms and more. Our Ontario portal includes search for homes for sale, rentals, commercial, land and new homes, sold and leased price pages, and browse pages across the GTA and surrounding regions. Data rules differ between boards, so we confirm what you are permitted to display and how it must be credited before we build."],
        list: ["Search by city, neighbourhood, school or listing number", "Filters by property type, price, bedrooms and features", "Sold, leased and rental price pages", "Open house, new construction and power of sale pages", "Map and list views that work well on phones"],
      },
      {
        h: "City and neighbourhood pages that rank",
        p: ["Real estate searches are local, so the strongest real estate sites have a page for every city and neighbourhood they serve, written with real local information: typical prices and recent sales, property types, schools, transit, amenities and lifestyle. We help you structure and write these pages so each is genuinely useful, avoids duplicate content and links naturally to listings, market data and your own services."],
      },
      {
        h: "Valuation, mortgage and tool pages",
        p: ["Tools bring visitors back and generate leads. A home valuation request, a mortgage payment calculator, a land transfer tax calculator, a mortgage rate comparison and a school finder help buyers and sellers make decisions, and give you a natural reason to start a conversation. We build these into the site and connect them to your CRM."],
      },
      {
        h: "Lead capture and follow-up",
        p: ["Every enquiry should reach you quickly and be recorded. We build forms, booking links and saved-search alerts that connect to your CRM and email. An AI assistant can answer questions about listings and neighbourhoods at any hour and hand over to you when a visitor is ready to talk, while you approve anything that involves advice or a commitment."],
      },
      {
        h: "Search visibility for agents and brokerages",
        p: ["We build real estate sites with technical SEO, structured data and answer-first content so they can be found by search engines and AI assistants. That includes fast loading, clean listing and city page structure, schema markup, a complete Google Business Profile and consistent details about you and your brokerage. Real estate is competitive, and ranking takes time and sustained content, so we plan a roadmap rather than promising a position."],
      },
    ],
    faqs: [
      { q: "Can you add MLS listings to my real estate website?", a: "Yes, where your board's data licence permits it. We confirm the rules first and build listing search, sold prices and market pages accordingly." },
      { q: "How do real estate agents get leads from their website?", a: "Through useful local content that ranks in search, tools such as valuations and calculators, clear calls to action and forms that connect straight to your CRM with fast follow-up." },
      { q: "Do I need a separate website if my brokerage already gives me a page?", a: "A brokerage page rarely lets you control your branding, content or search strategy. Your own site builds an asset you own and can grow, while still following your brokerage's advertising rules." },
      { q: "What pages should a real estate agent website have?", a: "Home, listings or search, neighbourhood and city guides, sold and market data, buyer and seller guides, a valuation request, testimonials, an about page and contact." },
      { q: "Can you build a website for a short-term rental or property management company?", a: "Yes. We built a lead-generation site for a short-term rental manager with service, pricing and area pages and a free rental analysis form." },
      { q: "Will my real estate website work well on phones?", a: "Yes. We design mobile first, since much property searching happens on phones." },
    ],
  },

  "law-firm-websites": {
    sections: [
      {
        h: "What clients look for in a law firm website",
        p: ["Someone searching for a lawyer is often facing a stressful decision. They want to know quickly whether you handle their kind of matter, whether you are credible, and how to reach you. A strong law firm website answers those questions in seconds with clear practice area pages, lawyer profiles and a simple way to get in touch."],
      },
      {
        h: "Practice area pages that rank",
        p: ["The core of a law firm's search presence is a page for each practice area and, where relevant, each type of matter. Each page should explain the issue in plain language, describe how the firm helps, outline typical steps and answer common questions, with a clear next step. Depth and accuracy matter, as legal topics are ones where search engines look closely at trust and expertise."],
        list: ["A page for each practice area, such as real estate law, family law, corporate and commercial, wills and estates, employment, immigration, litigation or others you practise", "Sub-pages for specific matters, for example buying a home, separation, incorporating a business or contesting an estate", "Plain-language guides and FAQs that answer what clients ask", "Location pages where the firm serves distinct communities"],
      },
      {
        h: "Lawyer profiles and credibility",
        p: ["Profiles for each lawyer show who clients will work with: photo, call year, areas of practice, languages, publications and professional memberships, along with a direct way to get in touch. Consistent, detailed profiles support trust and help search engines and AI assistants understand your expertise."],
      },
      {
        h: "Advertising rules and compliance",
        p: ["Law societies set rules on how lawyers advertise and describe their services, for example around claims of specialisation, testimonials and comparisons. Requirements differ by province. We build the site so required wording, disclaimers and contact details are easy to manage, and the firm remains responsible for ensuring its content complies with its regulator's rules."],
      },
      {
        h: "Secure, careful enquiry handling",
        p: ["Enquiry forms often collect sensitive information. We design them to collect only what is needed, warn visitors not to send confidential details before a retainer exists, store and transmit data securely and send it only to the right person. We also harden hosting and keep software updated to reduce the risk of attack."],
      },
      {
        h: "Local search and reviews",
        p: ["Most legal searches are local. We help set up a complete Google Business Profile, consistent firm details across the web and a respectful process for gathering reviews that follows your regulator's guidance, alongside location and practice-area pages that give real local information."],
      },
    ],
    faqs: [
      { q: "What should a law firm website include?", a: "A home page, a page for each practice area, lawyer profiles, an about page, guides or articles that answer common questions, and a clear contact page." },
      { q: "How can a law firm website rank higher on Google?", a: "Publish accurate, in-depth practice area content, show lawyer credentials, build local presence and reviews, keep the site fast and earn links from reputable sources. Results take time and cannot be guaranteed." },
      { q: "Are there rules about law firm advertising online?", a: "Yes. Law societies set advertising rules that vary by province, so check your regulator's current guidance. We build the site to make required wording easy to manage." },
      { q: "Can the site include a secure client enquiry form?", a: "Yes. We collect only what is needed and send it securely to the right person, with a notice that confidential details should not be sent before a retainer." },
      { q: "Can you build a bilingual law firm website?", a: "Yes. We build English and French sites, or other languages your clients use, with correct language tagging." },
      { q: "Can we update the content ourselves?", a: "Yes. We build with a content management system so your team can publish articles and edit pages." },
    ],
  },

  "insurance-company-websites": {
    sections: [
      {
        h: "What insurers, MGAs and brokers need from a website",
        p: ["Insurance websites serve several audiences at once: consumers comparing products, brokers and partners who need quick answers, and sometimes policyholders who need self-service. The best sites make each audience's job simple, explain complex products in plain language and give partners practical tools."],
      },
      {
        h: "Calculators and partner tools",
        p: ["Premium calculators, product pickers and reference tools help partners work faster and reduce calls to support. We have built three calculators for a national mortgage insurer, embedded on its own website in English and French. They show how a well-designed tool can estimate a premium rate, compare payment scenarios and support a purchase-plus-improvements purchase.", "Tools like these need accuracy, accessibility and clear disclaimers that results are estimates. We test them against known examples and write the supporting content so each tool is also a page that search engines and AI assistants can understand."],
        list: ["Premium and rate calculators", "Payment and scenario calculators", "Product picker or eligibility tools", "Document checklists and guides for partners", "Embedded tools that match your brand and work in English and French"],
      },
      {
        h: "Product and educational content",
        p: ["Insurance products are easy to misunderstand. We structure product pages so each explains who the product is for, what it covers, what it does not, how to apply or claim and the questions people ask most, in plain language. FAQs and comparison tables help consumers and give AI assistants accurate material to quote."],
      },
      {
        h: "Bilingual, accessible and secure",
        p: ["Many insurers must serve both English and French audiences, and accessibility is expected for public-facing sites. We build bilingual sites with correct language tagging, build to recognised accessibility standards and apply security best practice, including secure forms and hardened hosting."],
      },
      {
        h: "Search and answer engine optimisation for insurers",
        p: ["Insurance is a trust-heavy topic. We help insurers and brokers build authority with accurate, well-structured content, clear author and company information and structured data. The goal is to be a reliable source for both traditional search and AI-generated answers, while staying within the compliance rules that apply to your products."],
      },
    ],
    faqs: [
      { q: "Can you build an insurance calculator for my website?", a: "Yes. We built an insurance premium calculator and two other calculators for a national mortgage insurer, embedded on its website in English and French." },
      { q: "Can you build tools for brokers and partners?", a: "Yes. We build calculators, pickers, checklists and portals that help partners work faster." },
      { q: "Can the website be bilingual?", a: "Yes. We build English and French versions with proper language tagging for search engines." },
      { q: "How do you keep calculators accurate?", a: "We test against known examples, document the assumptions and include disclaimers that results are estimates." },
      { q: "Can you integrate with our existing systems?", a: "Yes. We integrate with CRMs, quoting systems and internal APIs where they are available." },
    ],
  },

  "corporate-websites": {
    sections: [
      {
        h: "What a corporate website has to achieve",
        p: ["A corporate website is the place customers, partners, candidates, journalists and investors go to check you out. It needs to state clearly what you do, prove you are credible, make the next step obvious and stay accurate. It also has to be fast, accessible, secure and easy for your team to update."],
      },
      {
        h: "Structure, messaging and content",
        p: ["We begin by agreeing who the site is for and what each audience needs. We then plan the structure and write clear messaging: what you offer, who it is for, proof such as case studies and clients, and calls to action. Page by page, we use clear headings, short answers up front and FAQs so the site works for both readers and search engines."],
        list: ["Home, about and leadership pages", "Service or product pages with clear outcomes", "Case studies and client stories", "News, insights and resources", "Careers pages", "Contact and enquiry pages"],
      },
      {
        h: "Performance, accessibility and security",
        p: ["Corporate sites are high-profile targets and must work for everyone. We build for speed and for recognised accessibility standards such as WCAG, noting that organisations in Ontario and elsewhere in Canada may have specific accessibility obligations. We also harden hosting, limit access, keep software updated and set up backups and monitoring."],
      },
      {
        h: "Governance and content management",
        p: ["A good corporate site needs clear ownership. We set up a content model and workflow so the right people can edit pages, with roles and approvals where required. We choose between WordPress and modern frameworks depending on your team, your budget and how often content changes."],
      },
      {
        h: "SEO and answer engine optimisation",
        p: ["Technical SEO, structured data for your organisation, consistent business information and answer-first content help a corporate site be found by search engines and understood by AI assistants. We also plan redirects carefully when replacing an existing site so you keep the visibility you have already earned."],
      },
    ],
    faqs: [
      { q: "How long does a corporate website take to build?", a: "It depends on size and approvals. A focused site can launch in weeks, while larger sites with multiple departments and languages take longer. We agree the scope and a timeline at the start." },
      { q: "Should we use WordPress or a custom framework?", a: "WordPress suits teams that want familiar editing. A modern framework such as Next.js suits sites that need top performance and custom features. We recommend the right fit for your needs." },
      { q: "Can you redesign our site without hurting search rankings?", a: "Yes. We map existing URLs, redirect them properly, keep what performs and monitor after launch." },
      { q: "Is the website accessible?", a: "We build to recognised accessibility standards and test with keyboard and screen reader tools. Your own obligations may vary, so confirm what applies to your organisation." },
      { q: "Can you maintain the site after launch?", a: "Yes. We offer maintenance, updates, security monitoring and ongoing improvements." },
    ],
  },

  "investor-relation-websites": {
    sections: [
      {
        h: "What investors and analysts expect",
        p: ["Investors and analysts visit an investor relations (IR) website to find the latest results, reports, presentations, news, governance information and contacts, and they expect it to be accurate, current and easy to navigate. A good IR site builds confidence in the company; an out-of-date or confusing one does the opposite."],
      },
      {
        h: "Core sections of an investor relations website",
        p: ["Content requirements vary by company and listing, but most IR sites include:"],
        list: ["Financial results, annual reports and quarterly reports", "Regulatory filings and links to the official filing systems", "Presentations, webcasts and event calendars", "News and press releases", "Governance information, board and committee details and policies", "Stock information and analyst coverage where applicable", "Shareholder FAQs and investor contacts", "Email alerts for new announcements"],
        after: ["Disclosure and listing rules are set by securities regulators and exchanges, and your legal and finance teams remain responsible for what is published. We build the structure and publishing workflow so accurate updates are quick and consistent."],
      },
      {
        h: "Publishing workflows and accuracy",
        p: ["The biggest risk on an IR site is stale or inconsistent information. We build a content model for reports, presentations and releases with clear dates, categories and archives, and set up roles and approvals so the right people review and publish. Where it helps, we integrate news feeds or document systems so announcements appear in one place."],
      },
      {
        h: "Accessibility, performance and security",
        p: ["IR sites need to work for every visitor and handle bursts of traffic around results. We build for speed and accessibility, use caching and content delivery to handle spikes and harden the site against common attacks. Security reviews and monitoring help protect a site that markets and stakeholders rely on."],
      },
      {
        h: "Search visibility and trust",
        p: ["Investors often reach an IR site through a search for the company name or ticker. We make sure your IR pages are well structured, clearly titled and easy for search engines to understand, with accurate organisation data so the company is described correctly in search results and in AI-generated answers."],
      },
    ],
    faqs: [
      { q: "What does an investor relations website include?", a: "Financial reports, filings, presentations, events, news, governance documents, stock information where applicable and investor contacts." },
      { q: "Can your team keep the IR site updated?", a: "Yes. We offer ongoing maintenance and updates, or we can train your team to publish content with approvals." },
      { q: "Can the site handle traffic spikes on results days?", a: "Yes. We use caching and content delivery and test performance so the site stays fast under load." },
      { q: "Do you build IR sites for private companies?", a: "Yes. Private companies, funds and growth-stage businesses also use investor pages to share updates with shareholders and prospective investors." },
    ],
  },

  "start-up-small-business-website": {
    sections: [
      {
        h: "What a new business needs from its first website",
        p: ["A new business website has four jobs: say clearly what you do, show you are credible, help people take the next step and be easy to find. You do not need dozens of pages. You need a handful that are clear and well written, built on foundations that can grow with you."],
      },
      {
        h: "A starter site, and what it should include",
        p: ["A well-built starter website normally has:"],
        list: ["A home page that explains what you do and who it is for", "Service or product pages with clear outcomes", "A page that shows proof: clients, results, reviews or your story", "A simple contact or booking page", "Basic search foundations: titles, descriptions, structured data and fast loading", "A privacy policy and terms of use"],
        after: ["From there you can add a blog, case studies, tools, bookings, payments or a full application as the business grows."],
      },
      {
        h: "Search and answer engine foundations from day one",
        p: ["Getting search basics right early saves rework. We write clear titles and headings, add structured data that states who you are and what you do, build fast pages and write FAQs that answer what customers ask, which also helps your content be quoted by AI assistants. We also help you set up a Google Business Profile if you serve a local area."],
      },
      {
        h: "Built to grow",
        p: ["Start-ups change fast. We build on technology that lets you add pages, a blog, a booking system, a customer portal or an AI assistant later without starting over. If you expect to need custom software, we can plan the website and the application together so they share the same design and data."],
      },
      {
        h: "Working with us",
        p: ["We keep the process simple: a short call to understand your business, a clear scope and quote, a design for your review, then build, launch and support. You will know what is being built, what it costs and what comes next."],
      },
    ],
    faqs: [
      { q: "How much does a small business website cost?", a: "It depends on the number of pages and features. A short call is enough for us to give you a clear estimate." },
      { q: "How many pages does a small business website need?", a: "Most need five to ten well-written pages to start. Quality and clarity matter more than page count." },
      { q: "Will my website show up on Google?", a: "A well-built site gives you the foundations to be found, but ranking depends on competition and takes time. We set up the technical basics and a content plan." },
      { q: "Can I update the site myself?", a: "Yes. We build with a content management system so you can edit text and publish posts." },
      { q: "Can the website grow into a full web application?", a: "Yes. We plan sites so you can add features such as bookings, accounts or custom tools later." },
    ],
  },

  "mortgage-software-development": {
    sections: [
      {
        h: "Software for every part of a mortgage business",
        p: ["Mortgage businesses run on a mix of websites, CRMs, calculators, document collection, lender portals and spreadsheets. Software development for the industry connects and improves those pieces so brokers spend more time advising and less time re-keying information. We build both the client-facing tools that generate and convert leads and the internal tools that speed up files."],
        list: ["Lead-generation websites and landing pages", "Mortgage calculators embedded on your site", "Client portals and document upload", "Application and pre-qualification intake forms", "CRM integrations and workflow automation", "AI agents for enquiries, document checks and summaries", "Dashboards and reporting for brokerages and lenders"],
      },
      {
        h: "Calculators and decision tools",
        p: ["Calculators are the most-used tools in the industry. We build payment, affordability, renewal, penalty, closing cost, land transfer tax, insurance premium, debt consolidation and refinance comparison calculators. Each is tested against known examples, shows its assumptions and carries clear disclaimers. We have built three calculators for a national mortgage insurer in English and French, and a calculator-driven platform for an Ontario brokerage."],
      },
      {
        h: "AI for mortgage teams",
        p: ["Used well, AI takes repetitive work off brokers and administrators. Typical uses include instant acknowledgement and qualification of new enquiries, checking that a document package is complete, summarising client calls for the file and keeping the CRM current. Licensed professionals approve anything that affects advice. We limit what data an agent can access, log what it does and review security before launch. Read our guide on AI agents for mortgage brokers."],
      },
      {
        h: "Compliance-aware by design",
        p: ["Mortgage is regulated, and client information is sensitive. Our founder holds Ontario mortgage and real estate licences, so we understand disclosures, the difference between a quote and an approval, and the care needed with personal and financial data. We build with access controls, audit trails and minimal data collection, and we document how systems work. Your organisation remains responsible for its compliance obligations, and we build to support them."],
      },
      {
        h: "Integrations and migration",
        p: ["New tools must work with what you use already. We integrate with CRMs, email, calendars, document systems and lender or rate data sources where they offer APIs, and we plan data migration so history is preserved."],
      },
    ],
    faqs: [
      { q: "What mortgage software can you build?", a: "Websites, calculators, client portals, intake forms, CRM integrations, AI agents and dashboards for brokers, lenders and insurers." },
      { q: "Can you integrate with my CRM?", a: "Usually, yes. We integrate with CRMs that offer APIs or standard integrations and plan the data flow with you." },
      { q: "Do you understand Canadian mortgage rules?", a: "Our team has two decades in the industry and our founder holds Ontario mortgage and real estate licences. You remain responsible for compliance, and we build to support it." },
      { q: "How long does a mortgage software project take?", a: "A calculator or landing page can be quick, while a portal or platform takes longer. We agree a first release that delivers value and extend it." },
    ],
  },

  "real-estate-technology": {
    sections: [
      {
        h: "Technology across the real estate journey",
        p: ["Real estate technology spans consumer-facing search and portals, agent and brokerage tools, and property operations. We build websites, portals, calculators, lead-routing and AI tools for each of them."],
        list: ["Listing search and market data portals", "Sold, leased and rental price pages", "Agent and brokerage websites with lead capture", "Valuation, mortgage and affordability tools", "Short-term rental and property management sites", "CRM integrations and follow-up automation"],
      },
      {
        h: "Data, licensing and accuracy",
        p: ["Listing and sold data come with licence rules that differ by board and region. Before building, we confirm what you may display and how it must be credited and refreshed. We then build search, filters and market pages that stay fast and accurate, with clear notices about data sources."],
      },
      {
        h: "Property operations and short-term rentals",
        p: ["Operators of short-term rentals and managed properties need sites that qualify owners, explain fees clearly and capture enquiries. We built such a site for a rental management company with service pages, area pages, a pricing comparison and a free rental analysis form. Licensing and registration rules for short-term rentals vary by municipality, and we help present them clearly."],
      },
      {
        h: "AI for real estate teams",
        p: ["AI assistants can answer listing and neighbourhood questions at any hour, qualify enquiries and prepare market summaries. Agents stay in control of advice, pricing and commitments, and we log what the assistant does."],
      },
    ],
    faqs: [
      { q: "What is real estate technology?", a: "It covers the websites, portals, data and tools that agents, brokerages, buyers, sellers and property operators use, including listing search, valuations, CRMs and automation." },
      { q: "Can you build a real estate portal?", a: "Yes. We built an Ontario portal with listing search, sold and rental price pages and city market pages." },
      { q: "Can you build lead tools for real estate agents?", a: "Yes. Valuation requests, calculators, saved searches and CRM-connected forms are common examples." },
    ],
  },

  "financial-services-ai": {
    sections: [
      {
        h: "Where software and AI help financial organisations",
        p: ["Banks, lenders, insurers, advisers and fintechs rely on accurate information, clear communication and strong controls. Software and AI can speed up routine work, improve the customer experience and make compliance steps more consistent, provided they are designed with care."],
        list: ["Comparison platforms for mortgages, loans, cards and savings", "Calculators and guided decision tools", "Client and partner portals", "Document checking and data extraction", "AI assistants grounded in approved content", "Dashboards and reporting"],
      },
      {
        h: "Comparison platforms",
        p: ["Comparison sites need consistent data, clear methodology, honest disclosure of how the site earns money and thorough content for each product. We build and operate comparison platforms, including a rate-comparison site covering mortgages, loans, credit cards and savings, and a platform comparing mobile and internet plans."],
      },
      {
        h: "Security, privacy and explainability",
        p: ["Financial software must protect sensitive data and explain how it reached a result. We design access control, encryption, audit logging and clear documentation into the system, minimise the data collected, and review security before launch. AI is used to prepare, check and summarise, with licensed people making decisions."],
      },
      {
        h: "Working within regulation",
        p: ["Financial regulation varies by activity and province. We do not provide legal or compliance advice, but we build systems that make it easier to apply your policies consistently: approvals, logs, disclosures and clear separation between information and advice."],
      },
    ],
    faqs: [
      { q: "Can AI be used safely in financial services?", a: "Yes, with limited data access, human approval for decisions, logging and a security review before launch." },
      { q: "Can you build a financial comparison website?", a: "Yes. We build and operate comparison platforms with structured data, calculators and guides." },
      { q: "Do you provide compliance advice?", a: "No. We build systems that support your compliance policies. Your legal and compliance teams remain responsible for decisions about regulation." },
    ],
  },
};
