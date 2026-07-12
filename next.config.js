/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: '/Covid-Tracker',
  assetPrefix: '/Covid-Tracker/',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
