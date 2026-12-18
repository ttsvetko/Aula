# Hosting and routing

Angular is configured for static output with file-format prerendering. The landing page, course and lesson pages, dictionary entries, and grammar topics are prerendered from the generated public route list. The build also emits `index.csr.html` as the client-rendered entry document. Deploy only `dist/hola-espanol/browser` to Cloudflare Pages; server build files outside that directory are not part of the site artifact.

Run `npm run start:prod` to build the production artifact and serve that static directory locally. This uses the same prerendered files and `_redirects` client-route mappings as the Pages deployment, without invoking Angular's watch-mode development server.

`public/_redirects` contains explicit 200 rewrites for supported client-only route families and their nested paths. Public routes are not caught by a global SPA rewrite. Unknown paths use the standalone bilingual `404.html`, which has a noindex directive and no script or external dependency. `_headers` defines CSP and cache/security headers; `robots.txt` excludes client-only paths.

Set `PUBLIC_SITE_ORIGIN` to the final absolute site origin before building so the generated sitemap contains production URLs. The default `https://hola-espanol.pages.dev` is provisional. After connecting a Pages project, deploy a preview and verify prerendered routes, route-family base and nested paths, unknown-route 404 behavior, rewrites, cache headers, CSP, and preview indexing. Local artifact checks do not prove the deployed edge behavior. No Pages deployment workflow is configured in this stage.
