// next.config.mjs
/** @type {import('next').NextConfig} */
const isProduction = process.env.NODE_ENV === "production"
const isPreview = process.env.VERCEL_ENV === "preview"

const RETIRED_PAGES = [
  ["/platform", "/architecture"],
  ["/solutions", "/products"],
  ["/company", "/about"],
  ["/research", "/benchmark"],
  ["/genome", "/architecture"],
  ["/genome/artent", "/architecture"],
  ["/genome/codex", "/architecture"],
  ["/genome/jitna", "/protocols/jitna-rfc-001"],
  ["/genome/rct-7", "/philosophy/rct-7"],
  ["/genome/signed-ai", "/architecture"],
  ["/genome/vault", "/architecture"],
  ["/technology/constitutional-ai", "/architecture"],
  ["/compare/constitutional-ai-vs-rag", "/compare"],
  // Round 120P item 8 (owner, 2026-12-11): archived in _archive/unused-routes/compare-2026-12-11
  ["/compare/delentia-labs-vs-llm-apis", "/compare"],
  ["/compare/verification-vs-prompt-engineering", "/compare"],
  ["/compare/delentiadb-vs-vector-databases", "/compare"],
]

const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  poweredByHeader: false,
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d2xsxph8kpxj0f.cloudfront.net",
      },
    ],
  },
  compress: true,
  experimental: {
    optimizeCss: true,
    cssChunking: true,
    // Disable client-side Router Cache for dynamically rendered pages (pages that
    // use headers(), cookies(), etc.). This ensures locale-switching via
    // /en/* ↔ /th/* always triggers a fresh RSC fetch — not a cached payload.
    staleTimes: { dynamic: 0 },
    optimizePackageImports: [
      "@radix-ui/react-accordion",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-tabs",
      "@radix-ui/react-tooltip",
      "lucide-react",      "recharts",
      "embla-carousel-react",      // NOTE: framer-motion intentionally excluded — its `motion` factory uses a
      // dynamic Proxy/function pattern that Turbopack's tree-shaking mishandles,
      // causing `motion.div` etc. to become `undefined` after HMR invalidation.
    ],
  },
  async redirects() {
    return [
      // Round 120N (owner approved, 2026-12-09): pages whose whole subject is a design that is not built
      // (the 10-layer stack, 7 genomes, "Constitutional AI Operating System", enterprise solutions) go to
      // the page that describes what exists. The old files stay in the repository (archive, not delete).
      ...RETIRED_PAGES.flatMap(([from, to]) => ["", "/en", "/th"].map((pre) => ({
        source: `${pre}${from}`, destination: `${pre}${to}`, permanent: true,
      }))),
      // Locale-prefixed static asset redirects to prevent Next.js i18n routing interference
      {
        source: "/th/assets/whitepaper-th.pdf",
        destination: "/assets/technical-whitepaper-th.pdf",
        permanent: false,
      },
      {
        source: "/th/assets/whitepaper.pdf",
        destination: "/assets/technical-whitepaper-th.pdf",
        permanent: false,
      },
      {
        source: "/en/assets/whitepaper.pdf",
        destination: "/assets/technical-whitepaper-en.pdf",
        permanent: false,
      },
      {
        source: "/th/assets/technical-whitepaper.pdf",
        destination: "/assets/technical-whitepaper-th.pdf",
        permanent: false,
      },
      {
        source: "/en/assets/technical-whitepaper.pdf",
        destination: "/assets/technical-whitepaper-en.pdf",
        permanent: false,
      },
      // General fallback for all other assets to strip locale prefixes
      {
        source: "/th/assets/:path*",
        destination: "/assets/:path*",
        permanent: false,
      },
      {
        source: "/en/assets/:path*",
        destination: "/assets/:path*",
        permanent: false,
      },
      // Next.js file-based metadata for app/apple-icon.tsx generates
      // <link href="/apple-icon.png"> but the actual route is /apple-icon.
      // Redirect the .png URL to the dynamic edge route.
      {
        source: "/apple-icon.png",
        destination: "/apple-icon",
        permanent: false,
      },
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index",
        destination: "/",
        permanent: true,
      },
      {
        source: "/technology/jitna-rfc-001",
        destination: "/protocols/jitna-rfc-001",
        permanent: true,
      },
      {
        source: "/en/technology/jitna-rfc-001",
        destination: "/en/protocols/jitna-rfc-001",
        permanent: true,
      },
      {
        source: "/technology/fdia-equation-explained",
        destination: "/blog/fdia-equation-explained",
        permanent: true,
      },
      {
        source: "/en/technology/fdia-equation-explained",
        destination: "/en/blog/fdia-equation-explained",
        permanent: true,
      },
      // SDK docs redirect — /docs and /th/docs both point to GitHub Pages
      {
        source: "/docs",
        destination: "https://delentia-labs.github.io/Delentia-OS/",
        permanent: false,
      },
      {
        source: "/en/docs",
        destination: "https://delentia-labs.github.io/Delentia-OS/",
        permanent: false,
      },
      {
        source: "/th/docs",
        destination: "https://delentia-labs.github.io/Delentia-OS/",
        permanent: false,
      },
      // Product page redirects: old brand URLs → new brand URLs
      {
        source: "/products/artent-ai",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/en/products/artent-ai",
        destination: "/en/products",
        permanent: true,
      },
      {
        source: "/th/products/artent-ai",
        destination: "/th/products",
        permanent: true,
      },
      {
        source: "/products/rctlabs",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/en/products/rctlabs",
        destination: "/en/products",
        permanent: true,
      },
      {
        source: "/th/products/rctlabs",
        destination: "/th/products",
        permanent: true,
      },
      {
        source: "/products/delentia-ai",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/en/products/delentia-ai",
        destination: "/en/products",
        permanent: true,
      },
      {
        source: "/th/products/delentia-ai",
        destination: "/th/products",
        permanent: true,
      },
      {
        source: "/products/delentia-platform",
        destination: "/products",
        permanent: true,
      },
      {
        source: "/en/products/delentia-platform",
        destination: "/en/products",
        permanent: true,
      },
      {
        source: "/th/products/delentia-platform",
        destination: "/th/products",
        permanent: true,
      },
      // Compare page redirects
      {
        source: "/compare/rctdb-vs-vector-databases",
        destination: "/compare",
        permanent: true,
      },
      {
        source: "/en/compare/rctdb-vs-vector-databases",
        destination: "/en/compare",
        permanent: true,
      },
      {
        source: "/th/compare/rctdb-vs-vector-databases",
        destination: "/th/compare",
        permanent: true,
      },
      {
        source: "/compare/rct-labs-vs-llm-apis",
        destination: "/compare",
        permanent: true,
      },

    ]
  },
  async headers() {
    const headers = [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "0" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // GA4 (gtag/js) and GTM (gtm.js) both served from googletagmanager.com
              // unsafe-eval: React dev mode needs it for callstack reconstruction; Vercel Live Preview also needs it.
              // Production builds (NODE_ENV=production) never use eval — React strips it at build time.
              `script-src 'self' ${!isProduction || isPreview ? "'unsafe-eval' " : ""}'unsafe-inline' https://vercel.live https://va.vercel-scripts.com https://www.googletagmanager.com https://asciinema.org`,
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              // www.google.com needed for GA4 attribution pixel (1×1 tracking image)
              "img-src 'self' data: blob: https://d2xsxph8kpxj0f.cloudfront.net https://delentia.com https://www.googletagmanager.com https://www.google.com",
              // stats.g.doubleclick.net needed for GA4 attribution and conversion tracking
              "connect-src 'self' https://*.supabase.co https://vercel.live wss://*.supabase.co https://api.delentia.com https://vitals.vercel-insights.com https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://region1.google-analytics.com https://region1.analytics.google.com https://stats.g.doubleclick.net https://www.google.com https://asciinema.org",
              "frame-src 'self' https://asciinema.org",
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
    ]

    if (isProduction) {
      headers.push({
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      })
    }

    return headers
  },
}

export default nextConfig;
