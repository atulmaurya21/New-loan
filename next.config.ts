import type { NextConfig } from "next";
// eslint-disable-next-line @typescript-eslint/no-var-requires
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  /* config options here */
  // You can add more performance-related Next.js options here
  ...(process.env.NODE_ENV === 'production' && {
    output: 'standalone',
    outputFileTracingRoot: '/app',
  }),
  
  // Disable Next.js development mode indicator
  devIndicators: {
    buildActivity: false,
    buildActivityPosition: 'bottom-right',
  },
  // Configure the server to use the PORT environment variable
  serverRuntimeConfig: {
    // Will only be available on the server side
  },
  publicRuntimeConfig: {
    // Will be available on both server and client
    port: process.env.PORT || 3000,
  },
  experimental: {
    // Add experimental flags here if needed
  },
};

export default withBundleAnalyzer(nextConfig);
