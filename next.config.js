/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable standalone output for Docker
  output: "standalone",
  // Disable type checking during build (we'll do it separately in CI)
  typescript: {
    ignoreBuildErrors: true,
  },
  // Disable ESLint during build (we'll do it separately in CI)
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Optimize images
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
