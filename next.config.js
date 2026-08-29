/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local photos in /public/images/gallery need no remote config.
    // If you switch to hosted image URLs later, add their domains here, e.g.:
    // remotePatterns: [{ protocol: 'https', hostname: 'your-image-host.com' }],
  },
};

module.exports = nextConfig;
