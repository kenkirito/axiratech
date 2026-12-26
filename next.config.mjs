/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF is noticeably smaller than WebP at the same visual quality.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 31, // rename a screenshot when you replace it
  },
};

export default nextConfig;
