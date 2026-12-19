import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "linkedin.com",
      },
      {
        protocol: "https",
        hostname: "panel.unival-cilegon.ac.id",
        pathname: "/storage/faculties/**",
      },
      {
        protocol: "https",
        hostname: "panel.unival-cilegon.ac.id",
        pathname: "/storage/news/**",
      },
      {
        protocol: "https",
        hostname: "panel.unival-cilegon.ac.id",
        pathname: "/storage/hero-sections/**",
      },
      {
        protocol: "https",
        hostname: "panel.unival-cilegon.ac.id",
        pathname: "/storage/about-sections/**",
      },
      {
        protocol: "http",
        hostname: "backend-unival.test",
        pathname: "/storage/**",
      },
    ],
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
  }
};

export default nextConfig;
