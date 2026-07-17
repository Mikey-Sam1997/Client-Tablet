const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin Turbopack's workspace root to this project's folder so Next
  // doesn't get confused by a stray lockfile in a parent directory.
  turbopack: {
    root: path.resolve(__dirname),
  },
  experimental: {
    // Resume uploads flow through the candidate Server Action, so raise
    // the body limit above the 1 MB default (5 MB file + form fields).
    serverActions: {
      bodySizeLimit: '6mb',
    },
  },
};

module.exports = nextConfig;
