/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tell webpack not to bundle these Node.js-only packages for the browser/edge
  serverExternalPackages: ["bcryptjs", "@prisma/client", "twilio"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  experimental: {
    // Limit static-generation worker concurrency to avoid OOM on low-memory build hosts
    cpus: 1,
  },
};

export default nextConfig;
