# Deployment

## Current

Netlify builds the main branch of this repository and publishes the contents of `dist` at [https://tcs-aquablast-preview.netlify.app/](https://tcs-aquablast-preview.netlify.app/).

Vite serves the preview from the domain root. The staging SEO setting, robots.txt, HTML metadata, and Netlify headers discourage indexing.

## Future production

Local development → this same AquaBlast repository → AquaBlast production hosting → AquaBlast production domain.

Only after explicit client launch approval:

1. Confirm source ownership, hosting, form backend, analytics, assets, and migration inventory.
2. Choose the production build base and domain configuration; do not reuse the temporary portfolio path by accident.
3. Apply the reviewed redirect and canonical plan and verify every legacy URL.
4. Run the production SEO launch-switch checklist, then enable indexing and publish the production sitemap.
5. Test the complete site, forms, mobile behavior, accessibility, structured data, and crawl responses before changing DNS or the existing production site.

No production-domain, DNS, or client-hosting switch is performed by repository creation.
