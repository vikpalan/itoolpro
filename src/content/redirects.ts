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
  "mortgage-payment-calculator": "/mortgage-payment-calculator",
  "maximum-mortgage-v3": "/mortgage-affordability-calculator",
  "ai-maximum-mortgage-calculator": "/mortgage-affordability-calculator",
  "ai-maximum-mortgage-calculator-v2": "/mortgage-affordability-calculator",
  "smart-affordability-stress-test-simulator": "/mortgage-affordability-calculator",
  "ai-required-income-calculator": "/required-income-calculator",
  "ai-powered-chat-bot": "/ai/ai-chatbots-virtual-assistants",
  "renewal-window-watcher-rate-drop-alerts": "/mortgage-renewal-calculator",
};

export function allRedirects() {
  const out: { source: string; destination: string; permanent: true }[] = [];
  for (const [from, to] of Object.entries(blogSlugMap))
    out.push({ source: `/${from}`, destination: `/blog/${to}`, permanent: true });
  for (const [slug, dest] of Object.entries(toolTargets))
    out.push({ source: `/ai/ai-mortgage-tools/${slug}`, destination: dest, permanent: true });
  out.push({ source: "/ai/ai-mortgage-tools/:path*", destination: "/ai", permanent: true });
  out.push({ source: "/ai/ai-mortgage-tools", destination: "/ai", permanent: true });
  return out;
}
