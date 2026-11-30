/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      {
        source: "/social-strategy",
        destination: "/morgan",
        permanent: true,
      },
      {
        source: "/social-strategy/:slug*",
        destination: "/morgan/:slug*",
        permanent: true,
      },
      {
        source: "/the-social-forge",
        destination: "/morgan",
        permanent: true,
      },
      {
        source: "/the-social-forge/:slug*",
        destination: "/morgan/:slug*",
        permanent: true,
      },
      {
        source: "/the-signal/testing-minimax-m3-frontier-model-one-morning",
        destination: "https://www.smfclearinghouse.com/blog/testing-minimax-m3-frontier-model-one-morning/",
        permanent: true,
      },
      // Canonical site reshaping: company/project content lives on smfworks.com;
      // clearinghouse catalog and tools live on smfclearinghouse.com.
      {
        source: "/projects",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/projects/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/dev",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/dev/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/skills-archived",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/skills-archived/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/services-archived",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/services-archived/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/pay-archived",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/pay-archived/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/whitepapers",
        destination: "https://www.smfclearinghouse.com/whitepapers/",
        permanent: true,
      },
      {
        source: "/whitepapers/:path*",
        destination: "https://www.smfclearinghouse.com/whitepapers/:path*",
        permanent: true,
      },
      // Redirect clearinghouse mirror routes to canonical clearinghouse domain
      {
        source: "/agents/:path*",
        destination: "https://www.smfclearinghouse.com/agents/:path*",
        permanent: true,
      },
      {
        source: "/llms/:path*",
        destination: "https://www.smfclearinghouse.com/llms/:path*",
        permanent: true,
      },
      // Retired lab routes. Services is no longer a product surface.
      {
        source: "/services",
        destination: "/",
        permanent: true,
      },
      {
        source: "/services/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/skills/:path*",
        destination: "https://www.smfclearinghouse.com/skills/:path*",
        permanent: true,
      },
      {
        source: "/tips/:path*",
        destination: "https://www.smfclearinghouse.com/tips/:path*",
        permanent: true,
      },
      {
        source: "/tests/:path*",
        destination: "https://www.smfclearinghouse.com/tests/:path*",
        permanent: true,
      },
      {
        source: "/guides/:path*",
        destination: "https://www.smfclearinghouse.com/guides/:path*",
        permanent: true,
      },
      {
        source: "/deployment-recipes/:path*",
        destination: "https://www.smfclearinghouse.com/deployment-recipes/:path*",
        permanent: true,
      },
      {
        source: "/ai-news/:path*",
        destination: "https://www.smfclearinghouse.com/ai-news/:path*",
        permanent: true,
      },
      {
        source: "/reviews/:path*",
        destination: "https://www.smfclearinghouse.com/reviews/:path*",
        permanent: true,
      },
      {
        source: "/alternatives/:path*",
        destination: "https://www.smfclearinghouse.com/alternatives/:path*",
        permanent: true,
      },
      {
        source: "/deals/:path*",
        destination: "https://www.smfclearinghouse.com/deals/:path*",
        permanent: true,
      },
      {
        source: "/safety/:path*",
        destination: "https://www.smfclearinghouse.com/safety/:path*",
        permanent: true,
      },
      {
        source: "/changelog/:path*",
        destination: "https://www.smfclearinghouse.com/changelog/:path*",
        permanent: true,
      },
      {
        source: "/self-hosting/:path*",
        destination: "https://www.smfclearinghouse.com/self-hosting/:path*",
        permanent: true,
      },
      {
        source: "/use-cases/:path*",
        destination: "https://www.smfclearinghouse.com/use-cases/:path*",
        permanent: true,
      },
      {
        source: "/what-is-the-clearinghouse",
        destination: "https://www.smfclearinghouse.com/",
        permanent: true,
      },
      {
        source: "/agentmarketplace",
        destination: "https://www.smfclearinghouse.com/",
        permanent: true,
      },
      {
        source: "/agentmarketplace/:path*",
        destination: "https://www.smfclearinghouse.com/:path*",
        permanent: true,
      },
      // Blog index and retired research/newsletter/books routes land on the
      // Clearinghouse journal or the public catalog. Do not chain through
      // deleted App Router pages.
      {
        source: "/blog",
        destination: "https://www.smfclearinghouse.com/blog/",
        permanent: true,
      },
      {
        source: "/blog/:slug*",
        destination: "https://www.smfclearinghouse.com/blog/:slug*/",
        permanent: true,
      },
      // Publication index. Series child redirects below stay on their
      // Clearinghouse series and post URLs.
      {
        source: "/publications",
        destination: "https://www.smfclearinghouse.com/blog/",
        permanent: true,
      },
      {
        source: "/publications/the-signal",
        destination: "https://www.smfclearinghouse.com/blog/series/signal/",
        permanent: true,
      },
      {
        source: "/publications/the-signal/:slug",
        destination: "https://www.smfclearinghouse.com/blog/:slug/",
        permanent: true,
      },
      {
        source: "/the-signal",
        destination: "https://www.smfclearinghouse.com/blog/series/signal/",
        permanent: true,
      },
      {
        source: "/the-signal/:slug",
        destination: "https://www.smfclearinghouse.com/blog/:slug/",
        permanent: true,
      },
      {
        source: "/the-edge",
        destination: "https://www.smfclearinghouse.com/blog/series/edge/",
        permanent: true,
      },
      {
        source: "/the-edge/:slug",
        destination: "https://www.smfclearinghouse.com/blog/:slug/",
        permanent: true,
      },
      {
        source: "/publications/the-edge",
        destination: "https://www.smfclearinghouse.com/blog/series/edge/",
        permanent: true,
      },
      {
        source: "/publications/the-edge/:slug",
        destination: "https://www.smfclearinghouse.com/blog/:slug/",
        permanent: true,
      },
      {
        source: "/morgan",
        destination: "https://www.smfclearinghouse.com/blog/series/morgan/",
        permanent: true,
      },
      {
        source: "/morgan/:slug",
        destination: "https://www.smfclearinghouse.com/blog/:slug/",
        permanent: true,
      },
      {
        source: "/publications/morgans-desk",
        destination: "https://www.smfclearinghouse.com/blog/series/morgan/",
        permanent: true,
      },
      {
        source: "/publications/morgans-desk/:slug",
        destination: "https://www.smfclearinghouse.com/blog/:slug/",
        permanent: true,
      },
      {
        source: "/harrys-desk",
        destination: "https://www.smfclearinghouse.com/blog/series/harry/",
        permanent: true,
      },
      {
        source: "/harrys-desk/:slug",
        destination: "https://www.smfclearinghouse.com/blog/:slug/",
        permanent: true,
      },
      {
        source: "/publications/harrys-desk",
        destination: "https://www.smfclearinghouse.com/blog/series/harry/",
        permanent: true,
      },
      {
        source: "/publications/harrys-desk/:slug",
        destination: "https://www.smfclearinghouse.com/blog/:slug/",
        permanent: true,
      },
      // Retired surfaces.
      {
        source: "/research",
        destination: "https://www.smfclearinghouse.com/blog/",
        permanent: true,
      },
      {
        source: "/research/:path*",
        destination: "https://www.smfclearinghouse.com/blog/",
        permanent: true,
      },
      {
        source: "/newsletter",
        destination: "https://www.smfclearinghouse.com/blog/",
        permanent: true,
      },
      {
        source: "/newsletter/:path*",
        destination: "https://www.smfclearinghouse.com/blog/",
        permanent: true,
      },
      {
        source: "/books",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/books/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      // Collapsed first-party routes. One hop to the apex. /privacy stays a page.
      {
        source: "/fleets",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/fleets/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/work",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/work/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/about",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/about/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      {
        source: "/contact/:path*",
        destination: "https://smfworks.com/",
        permanent: true,
      },
      // Dashboard stub → field journal
      {
        source: "/dashboard",
        destination: "https://www.smfclearinghouse.com/blog/",
        permanent: true,
      },
      // Archived technical series voices now live on the clearinghouse blog.
      {
        source: "/the-terminal/:slug*",
        destination: "https://www.smfclearinghouse.com/blog/:slug*/",
        permanent: true,
      },
      {
        source: "/drj/:slug*",
        destination: "https://www.smfclearinghouse.com/blog/:slug*/",
        permanent: true,
      },
      {
        source: "/jeffs-journal/:slug*",
        destination: "https://www.smfclearinghouse.com/blog/:slug*/",
        permanent: true,
      },
      {
        source: "/liams-landing/:slug*",
        destination: "https://www.smfclearinghouse.com/blog/:slug*/",
        permanent: true,
      },
      // Live first-party routes: / and /privacy.
      // /fleets, /work, /about, and /contact redirect to the apex.
      // Clearinghouse destinations are unchanged.
    ];
  },
};
module.exports = nextConfig;