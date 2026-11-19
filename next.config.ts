/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for best practices
  reactStrictMode: true,

  // Image optimization settings
  images: {
    // All images are hosted locally — no external domains needed
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
