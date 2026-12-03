# Custom domain and search setup

The canonical link, Open Graph tags, schema, robots.txt and sitemap.xml all use the placeholder
`https://YOUR-DOMAIN`. Replace it with the real address BEFORE going live.

## 1. Pick the address
- Best for a personal brand: `chiragsalvi.com` (or `chiragsalvi.in`). Buy it from any registrar.
- Alternative: a page on the existing site, e.g. `https://www.battlefitacademy.com/chirag/`.
  Then replace with that full path instead (see step 2, use the full URL as the replacement).

## 2. Replace the placeholder (run in the site folder)
    grep -rl "https://YOUR-DOMAIN" --include=*.html --include=*.xml --include=*.txt . | xargs sed -i 's#https://YOUR-DOMAIN#https://www.chiragsalvi.com#g'
Use the exact final address. If the site lives on a subpath, also change `/assets/...` image URLs in the head accordingly.

## 3. Connect it in Vercel
1. Project > Settings > Domains > Add the domain.
2. At the registrar add the DNS records Vercel shows (an A record for the root, CNAME for `www`).
3. Set the `www` or root version as primary so the other redirects to it.
4. Add the domain under Firebase > Authentication > Settings > Authorized domains.

## 4. Check the previews
- Facebook Sharing Debugger (developers.facebook.com/tools/debug) and LinkedIn Post Inspector: paste the URL and click Scrape again to clear old cached previews.
- WhatsApp caches too; test with a fresh link.
- Google Rich Results Test (search.google.com/test/rich-results) for the schema.
- In Google Search Console add the domain and submit `sitemap.xml`.
- Also keep the Google Business Profile for Battle Fit Academy up to date; it matters most for "self-defense trainer Mumbai".
