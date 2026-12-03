import { siteUrl } from "@/lib/site-url";

function sitemapXml(): string {
  const origin = siteUrl().origin;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>${origin}</loc></url>
<url><loc>${origin}/create</loc></url>
</urlset>`;
}

export function GET() {
  return new Response(sitemapXml(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
