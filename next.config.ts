import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Only project screenshots in public/images/projects/ go through the image optimizer (see projectImageSchema).
  images: { localPatterns: [{ pathname: "/images/projects/**", search: "" }] },
};

export default nextConfig;
