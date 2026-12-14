# APINORDIC website

Static Finnish/English honey catalogue from Southwest Finland. FI/EN uses data-fi and data-en attributes and localStorage.

## Deployment and backups
- Production: main, https://apinordic.com and https://www.apinordic.com.
- Development: development, Cloudflare protected preview; deploy preview with npx wrangler preview.
- Production deploy: npx wrangler deploy. Root directory is the repository; .assetsignore excludes internal files.
- Keep backup-2026-12-13 and backup/2026-12-11-public-site and the independent local backup intact.
- Review preview, test both languages and mobile, and obtain owner approval before merging. Do not delete development.

## Catalogue and SEO
- verkkokauppa.html is the catalogue; hunaja-250.html, hunaja-500.html, hunaja-duo.html, hunajakenno.html and siitepoly.html are individual product pages.
- hunajamme.html is a legacy redirect. Maintain canonical URLs, sitemap.xml, robots.txt and accurate Product/Offer data.
- All products are sold out; no orders or payments are accepted. Keep cart and checkout routes disabled until a separately approved sales launch.
- catalog-filters.js handles category filtering independently of the dormant sales code.
- Contact uses a user-controlled mailto draft. Traceability reads batches.json; see BATCHES.md for publication rules.
- Validate structured data with Google Rich Results code mode while previews require login. Retest public URLs after release.

## Assets and testing
- Preserve original images and logo; do not crop the logo or add a duplicate wordmark.
- Before release test navigation, language, category filters, contact, traceability, sold-out state, asset exclusions, redirects, response headers and mobile performance.
- Do not publish private batch records, credentials or repository documentation.

Contact: info@apinordic.com
Instagram: https://www.instagram.com/apinordic/
