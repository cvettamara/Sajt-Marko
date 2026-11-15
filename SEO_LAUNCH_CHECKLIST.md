# SEO Launch Checklist

## Client information required

- [ ] Production domain (set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin).
- [ ] Final studio/brand name and approved site-wide description.
- [ ] Verified public email address, if it should appear on the site and in structured data.
- [ ] Verified public telephone number, if it should appear on the site and in structured data.
- [ ] Approved service location or complete postal address, if the studio wants it published.
- [ ] Official social profile URLs (only profiles controlled by the studio).
- [ ] Confirmed project names, project narratives, categories, locations, scope, and completion dates.
- [ ] Final project photography and image-by-image descriptions matching the actual photographs.
- [ ] Final homepage copy and approved page descriptions.
- [ ] Brand-approved favicon artwork and social-sharing image, if different from the current monogram/no-image defaults.

## Before launch

- [ ] Replace all sample project content and placeholder project images before representing them as completed client work.
- [ ] Replace and verify every provisional image alt description in `src/data/projects.ts` against its real photograph.
- [ ] Confirm each page has one meaningful H1 and that page copy is accurate.
- [ ] Set `NEXT_PUBLIC_SITE_URL`, then verify canonical links, `sitemap.xml`, and `robots.txt` use the production domain.
- [ ] Validate ProfessionalService and project CreativeWork JSON-LD; ensure only client-verified fields are present.
- [ ] Submit the production sitemap in Google Search Console and Bing Webmaster Tools.
- [ ] Test page titles/descriptions, social previews, mobile rendering, and all project URLs after deployment.
- [ ] Confirm the deployed robots policy permits indexing and that no staging or preview domain is indexed.