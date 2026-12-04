export const SITE = {
  name: "iToolPro",
  legalName: "iToolPro Inc.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.itoolpro.com",
  tagline: "AI agents, custom AI applications and enterprise software",
  description:
    "iToolPro designs, builds and secures custom AI agents, AI applications, enterprise software, mobile apps and search-optimised websites for mortgage, real estate and enterprise teams across Canada.",
  booking: "https://calendly.com/itoolpro/15min",
  linkedin: "https://www.linkedin.com/in/vikpalan/",
  foundedNote: "20 years serving the Canadian mortgage industry",
};
export const abs = (path: string) => `${SITE.url}${path}`;
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
export const ORG_ID = `${SITE.url}/#organization`;
export const SITE_ID = `${SITE.url}/#website`;
