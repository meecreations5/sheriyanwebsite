// Next.js application configuration. All public pages use clean App Router URLs.
// Redirects keep the original V6.9 .html bookmarks and enquiry/product query strings working.
const legacyPages = ['collections', 'collection', 'look', 'story', 'bespoke', 'film', 'testimonials', 'contact'];
const nextConfig = {
  reactStrictMode: true,
  images:{deviceSizes:[640,768,960,1080,1440,1920],imageSizes:[32,64,128,256,384],qualities:[75,85],formats:['image/webp'],minimumCacheTTL:3600,remotePatterns:[{protocol:'https',hostname:'firebasestorage.googleapis.com',pathname:'/v0/b/shanerynwesbite.firebasestorage.app/o/media%2F*'}]},
  async headers(){return [{source:'/:file(sh-css-[a-f0-9]+\\.css)',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},{source:'/sw.js',headers:[{key:'Cache-Control',value:'no-store, max-age=0'},{key:'Service-Worker-Allowed',value:'/'}]}]},
  async redirects() {
    return [
      {source: '/new-drop', destination: '/collections', permanent: true},
      {source: '/new-drop.html', destination: '/collections', permanent: true},
      {source: '/consultation', destination: '/bespoke#services', permanent: true},
      {source: '/consultation.html', destination: '/bespoke#services', permanent: true},
      {source: '/index.html', destination: '/', permanent: true},
      ...legacyPages.map(slug => ({source: `/${slug}.html`, destination: `/${slug}`, permanent: true}))
    ];
  }
};
export default nextConfig;
