/** @type {import('next').NextConfig} */
const nextConfig = {
  // Round 1 rule: static frontend only. Every page is exported as plain HTML/JS.
  // No API routes, server actions or backend code exist in this project.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
