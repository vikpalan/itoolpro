import type { NextConfig } from "next";
import { allRedirects } from "./src/content/redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return allRedirects();
  },
};

export default nextConfig;
