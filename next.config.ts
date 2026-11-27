import type { NextConfig } from "next";

/**
 * GoGame - Next.js Configuration
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  turbopack: {},
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gogame-pk.pk",
      },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 320, 384],
    qualities: [75, 80, 90, 100],
  },

  async redirects() {
    return [
      // Legacy Khelo786 → GoGame
      { source: "/download-khelo786", destination: "/download-gogame", permanent: true },
      { source: "/deposit-money-in-khelo786", destination: "/deposit-money-in-gogame", permanent: true },
      { source: "/withdraw-money-from-khelo786", destination: "/withdraw-money-from-gogame", permanent: true },
      { source: "/khelo786-for-pc", destination: "/gogame-for-pc", permanent: true },
      // Legacy PK365 / BN55 → GoGame
      { source: "/download-pk365", destination: "/download-gogame", permanent: true },
      { source: "/deposit-money-in-pk365", destination: "/deposit-money-in-gogame", permanent: true },
      { source: "/withdraw-money-from-pk365", destination: "/withdraw-money-from-gogame", permanent: true },
      { source: "/pk365-for-pc", destination: "/gogame-for-pc", permanent: true },
      { source: "/download-bn55", destination: "/download-gogame", permanent: true },
      { source: "/deposit-money-in-bn55", destination: "/deposit-money-in-gogame", permanent: true },
      { source: "/withdraw-money-from-bn55", destination: "/withdraw-money-from-gogame", permanent: true },
      { source: "/bn55-for-pc", destination: "/gogame-for-pc", permanent: true },
      // Legacy blogs → GoGame blogs
      { source: "/blog/how-to-download-install-khelo786-apk-pakistan", destination: "/blog/how-to-download-install-gogame-apk-pakistan", permanent: true },
      { source: "/blog/create-khelo786-account-and-login", destination: "/blog/create-gogame-account-and-login", permanent: true },
      { source: "/blog/khelo786-deposit-jazzcash-easypaisa-guide", destination: "/blog/gogame-deposit-jazzcash-easypaisa-guide", permanent: true },
      { source: "/blog/khelo786-withdraw-money-guide", destination: "/blog/gogame-withdraw-money-guide", permanent: true },
      { source: "/blog/khelo786-app-review-2026", destination: "/blog/gogame-app-review-2026", permanent: true },
      { source: "/blog/is-khelo786-safe-legal-pakistan", destination: "/blog/is-gogame-safe-legal-pakistan", permanent: true },
      { source: "/blog/khelo786-welcome-bonus-guide", destination: "/blog/gogame-welcome-bonus-guide", permanent: true },
      { source: "/blog/how-to-use-khelo786-app-pakistan-guide", destination: "/blog/how-to-use-gogame-app-pakistan-guide", permanent: true },
      { source: "/blog/ways-to-earn-money-with-khelo786-2026", destination: "/blog/gogame-welcome-bonus-guide", permanent: true },
      { source: "/blog/pk365-app-review-2026", destination: "/blog/gogame-app-review-2026", permanent: true },
      { source: "/blog/how-to-download-install-pk365-apk-pakistan", destination: "/blog/how-to-download-install-gogame-apk-pakistan", permanent: true },
      { source: "/blog/create-pk365-account-and-login", destination: "/blog/create-gogame-account-and-login", permanent: true },
      { source: "/blog/pk365-deposit-jazzcash-easypaisa-guide", destination: "/blog/gogame-deposit-jazzcash-easypaisa-guide", permanent: true },
      { source: "/blog/pk365-withdraw-money-guide", destination: "/blog/gogame-withdraw-money-guide", permanent: true },
      { source: "/blog/pk365-welcome-bonus-guide", destination: "/blog/gogame-welcome-bonus-guide", permanent: true },
      { source: "/blog/is-pk365-safe-legal-pakistan", destination: "/blog/is-gogame-safe-legal-pakistan", permanent: true },
      { source: "/blog/how-to-use-pk365-app-pakistan-guide", destination: "/blog/how-to-use-gogame-app-pakistan-guide", permanent: true },
      { source: "/blog/ways-to-earn-money-with-pk365-2026", destination: "/blog/gogame-welcome-bonus-guide", permanent: true },
      { source: "/blog/bn55-app-review-2026", destination: "/blog/gogame-app-review-2026", permanent: true },
      { source: "/blog/create-bn55-account-and-login", destination: "/blog/create-gogame-account-and-login", permanent: true },
      { source: "/blog/is-bn55-safe-legal-pakistan", destination: "/blog/is-gogame-safe-legal-pakistan", permanent: true },
      { source: "/blog/bn55-bonuses-vip-guide", destination: "/blog/gogame-welcome-bonus-guide", permanent: true },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/.well-known/:path*",
        destination: "/.well-known/:path*",
      },
      // SEO / crawler aliases (index.xml is served from public/index.xml)
      { source: "/sitemap_index.xml", destination: "/sitemap-index.xml" },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/css/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          { key: "X-Robots-Tag", value: "noindex" },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
      {
        source: "/favicon-16x16.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
      {
        source: "/favicon-32x32.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, must-revalidate",
          },
        ],
      },
    ];
  },

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
      config.target = ["web", "es2022"];
      config.resolve.alias = {
        ...config.resolve.alias,
        "../build/polyfills/polyfill-module": false,
        "next/dist/build/polyfills/polyfill-module": false,
      };
    }
    return config;
  },

  experimental: {
    optimizeCss: true,
    inlineCss: true,
    scrollRestoration: true,
    optimizePackageImports: ["react-icons"],
  },

  modularizeImports: {
    "react-icons": {
      transform: "react-icons/{{member}}",
    },
  },
};

export default nextConfig;
