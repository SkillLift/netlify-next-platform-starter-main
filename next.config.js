/** @type {import('next').NextConfig} */
const nextConfig = {
    
  experimental: {
    // Required for long slugs
    serverActions: true,
    largePageDataBytes: 256 * 1024 // 256KB
  }
};

module.exports = nextConfig;