import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Pure CSS architecture - zero Tailwind dependencies */
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
