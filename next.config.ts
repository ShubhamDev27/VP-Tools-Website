import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
  async redirects() {
    return [
      // 301 Permanent Redirect: non-www -> www (Prevents split authority)
      {
        source: "/:path*",
        has: [{ type: "host", value: "vptools.in" }],
        destination: "https://www.vptools.in/:path*",
        permanent: true,
      },
      // Legacy URL mappings for indexed sitelinks
      { source: "/about-us", destination: "/#about", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/our-products", destination: "/#products", permanent: true },
      { source: "/products", destination: "/#products", permanent: true },
      { source: "/our-services", destination: "/#products", permanent: true },
      { source: "/services", destination: "/#products", permanent: true },
      { source: "/book-service", destination: "/#contact", permanent: true },
      { source: "/facilities", destination: "/#facilities", permanent: true },
      { source: "/publications", destination: "/#publications", permanent: true },
      { source: "/certificates", destination: "/#certificates", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/contact-us", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
