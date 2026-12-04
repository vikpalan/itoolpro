// Old WordPress URL -> new URL. Used by next.config.ts (permanent 301s).

// Blog posts moved under /blog/ with shorter slugs.
export const blogSlugMap: Record<string, string> = {
  "mortgage-website-design-and-development-canada": "mortgage-website-design-canada",
  "ai-powered-websites-for-canadian-mortgage-brokers": "ai-websites-canadian-mortgage-brokers",
  "what-are-the-best-ai-tools-for-my-website-in-2025": "best-ai-tools-for-your-website",
  "ai-enabled-website-design-in-toronto": "ai-website-design-toronto",
  "local-seo-and-toronto-website-design-a-winning-combination": "local-seo-toronto-website-design",
  "elevate-your-real-estate-business-with-itoolpo-the-ultimate-choice-for-real-estate-website-design-in-toronto": "real-estate-website-design-toronto",
  "creating-a-successful-mortgage-website-in-toronto": "successful-mortgage-website-toronto",
  "torontos-startups-web-design-strategies-for-early-stage-success": "startup-web-design-toronto",
  "seo-strategies-for-mortgage-websites-getting-found-online": "seo-for-mortgage-websites",
  "7-key-elements-for-a-high-converting-mortgage-website": "high-converting-mortgage-website",
  "mobile-optimization-ensuring-your-mortgage-website-is-responsive": "mobile-friendly-mortgage-website",
  "the-importance-of-user-friendly-design-in-mortgage-websites": "user-friendly-mortgage-website-design",
  "is-ai-recommending-you-as-a-mortgage-broker-find-out-now": "ai-recommending-mortgage-broker",
};

// The /ai/ai-mortgage-tools/ section is being removed. Specific pages with a
// close equivalent go there; everything else falls through to /ai/.
const toolTargets: Record<string, string> = {
  "ai-powered-chat-bot": "/services/custom-ai-applications",
  "ppi-with-scenarios-v2": "/case-studies/canada-guaranty-ppi-calculator",
  "purchase-improvement-with-scnarios": "/case-studies/canada-guaranty-ppi-calculator",
  "purchase-improvement-calculator": "/case-studies/canada-guaranty-ppi-calculator",
  "purchase-improvement-calculator-v2": "/case-studies/canada-guaranty-ppi-calculator",
  "cg-insurance-product-picker": "/case-studies/canada-guaranty-ppi-calculator",
};
// The old site had many free calculator pages. Until they are rebuilt they go to /tools.
const calculators = [
  "mortgage-payment-calculator", "mortgage-affordability-calculator", "mortgage-insurance-calculator", "mortgage-insurance-calculator-2",
  "mortgage-calculator", "mortgage-calculator-v2", "required-income-calculator", "purchase-calculator", "land-transfer-calculator",
  "land-transfer-tax-calculator", "debt-service-calculator", "closing-costs-calculator", "mortgage-renewal-calculator", "closing",
  "car-loan", "gst-hst-2", "tfsa",
];
// Other old pages mapped to the closest new page.
const pageMap: Record<string, string> = {
  "website-design": "/services/website-design-and-development",
  "search-engine-optimization-seo": "/services/website-design-and-development",
  "web-application-development-canada": "/services/enterprise-software",
  "mobile-app-development": "/services/mobile-app-development",
  "cybersecurity": "/services/cybersecurity",
  "cybersecurity/penetration-testing": "/services/cybersecurity",
  "cybersecurity/compromise-assessment": "/services/cybersecurity",
  "cybersecurity/ransomware-readiness": "/services/cybersecurity",
  "cybersecurity/cyber-risk-assessment": "/services/cybersecurity",
  "cybersecurity/ai-security-assessment": "/services/cybersecurity",
  "cybersecurity/soc-threat-risk-assessment": "/services/cybersecurity",
  "ai": "/services",
  "ai/ai-integration-services": "/services/ai-automation-and-agents",
  "ai/ai-automation-services": "/services/ai-automation-and-agents",
  "ai/ai-chatbots-virtual-assistants": "/services/custom-ai-applications",
  "ai/ai-powered-analytics-insights": "/services/custom-ai-applications",
  "ai/custom-ai-solutions": "/services/custom-ai-applications",
  "ai/ai-consulting-strategy": "/services/ai-automation-and-agents",
  "ai/case-study": "/case-studies",
  "ai/cg-insurance-product-picker": "/case-studies/canada-guaranty-ppi-calculator",
  "ppi-french-v3": "/case-studies/canada-guaranty-ppi-calculator",
  "ppi-with-scenarios-v3": "/case-studies/canada-guaranty-ppi-calculator",
  "purchase-plus-improvement-calculator-v6": "/case-studies/canada-guaranty-ppi-calculator",
  "purchase-plus-improvements-calculator-v4": "/case-studies/canada-guaranty-ppi-calculator",
  "purchase-improvement-calculator-cg": "/case-studies/canada-guaranty-ppi-calculator",
  "about-itoolpro": "/about",
  "our-team": "/about",
  "clients": "/case-studies",
  "get-in-touch": "/contact",
  "schedule-a-call": "/contact",
  "get-started-now-request-quote": "/contact",
  "sign-up-now": "/contact",
  "pricing": "/contact",
};

export function allRedirects() {
  const out: { source: string; destination: string; permanent: true }[] = [];
  for (const [from, to] of Object.entries(blogSlugMap))
    out.push({ source: `/${from}`, destination: `/blog/${to}`, permanent: true });
  for (const [slug, dest] of Object.entries(toolTargets))
    out.push({ source: `/ai/ai-mortgage-tools/${slug}`, destination: dest, permanent: true });
  for (const c of calculators) out.push({ source: `/${c}`, destination: "/tools", permanent: true });
  for (const [from, to] of Object.entries(pageMap)) out.push({ source: `/${from}`, destination: to, permanent: true });
  out.push({ source: "/ai/ai-mortgage-tools/:path*", destination: "/tools", permanent: true });
  out.push({ source: "/ai/ai-mortgage-tools", destination: "/tools", permanent: true });
  return out;
}
