/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  outputFileTracingIncludes: {
    "/*": ["./kaftans-pics/**/*", "./kaftans-gallery/**/*", "./descriptions/**/*", "./description/**/*", "./sizes-prices/**/*", "./design/**/*"]
  },
  outputFileTracingExcludes: { "/*": ["./.env*", "./.git/**/*", "./tests/**/*"] },
  images: { remotePatterns: [] }
};
export default nextConfig;
