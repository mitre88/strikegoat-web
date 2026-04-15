/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "developer.apple.com",
        pathname: "/assets/**",
      },
      {
        protocol: "https",
        hostname: "tools.applemediaservices.com",
        pathname: "/api/**",
      },
    ],
    unoptimized: true,
  },
};

module.exports = nextConfig;
