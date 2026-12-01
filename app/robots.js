import {publicSiteOrigin} from '@/lib/seo-utils';
export default function robots() {
  const origin = publicSiteOrigin();
  return {
    rules: [{
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/', '/cms-seed/', '/_qa_v1194_styling.html', '/_v190-visual-check.html'],
    }],
    ...(origin ? {sitemap: origin + '/sitemap.xml', host: origin} : {}),
  };
}
