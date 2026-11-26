// duk.fun is a finished static site. Every page and asset lives in /public.
// These rewrites serve it exactly like the original deployment.
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/index.html' },
        // clean urls: /memes -> /memes.html
        { source: '/:page((?!api|_next)[a-z0-9-]+)', destination: '/:page.html' },
      ],
      afterFiles: [],
      // anything that doesn't exist gets the duk 404 page
      fallback: [{ source: '/:path*', destination: '/404.html' }],
    };
  },
  async headers() {
    return [
      { source: '/assets/duk-hour.ics', headers: [{ key: 'Content-Type', value: 'text/calendar; charset=utf-8' }] },
      { source: '/manifest.webmanifest', headers: [{ key: 'Content-Type', value: 'application/manifest+json' }] },
    ];
  },
};
export default nextConfig;
