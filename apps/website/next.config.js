const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@bigrack/shared'],
  // Docker image: a self-contained server (apps/website/Dockerfile)
  ...(process.env.NEXT_STANDALONE === '1' && {
    output: 'standalone',
    outputFileTracingRoot: path.join(__dirname, '../..'),
  }),
};

module.exports = nextConfig;
