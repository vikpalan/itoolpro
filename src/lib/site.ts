export const SITE = {
  name: "iToolPro",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.itoolpro.com",
  tagline: "AI development, websites and software for Canadian businesses",
  description:
    "iToolPro builds AI agents, automation, websites, mobile apps and software for mortgage, real estate and enterprise clients in Toronto and across Canada.",
  address: { street: "60 Atlantic Ave, Suite 200", city: "Toronto", region: "ON", country: "CA" },
  booking: "https://calendly.com/itoolpro/15min",
};
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data) });
