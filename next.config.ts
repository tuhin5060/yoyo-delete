import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Basic optimizations for all platforms
  poweredByHeader: false,
  compress: true,
  
  // Image optimization (compatible with free tiers)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  
  // Build optimizations
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  
  // Environment optimization
  env: {
    NEXT_TELEMETRY_DISABLED: '1',
  },
  
  // Performance optimization
  // swcMinify was removed in Next.js 15; SWC minification is always on
  
  // TypeScript configuration
  typescript: {
    ignoreBuildErrors: false,
  },
  
  // ESLint configuration  
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Output configuration for static export (compatible with all platforms)
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  trailingSlash: true,
  
  // Disable image optimization for static export
  ...(process.env.NODE_ENV === 'production' && {
    images: {
      unoptimized: true,
    },
  }),
};

export default nextConfig;
