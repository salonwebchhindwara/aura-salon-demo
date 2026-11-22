# Salon website (static, no build step)

Edit ONLY js/config.js for each new customer: name, phone, WhatsApp, services, prices, locations images.

## Folder
- index.html, services.html  - pages
- css/style.css, js/app.js   - shared code (do not edit per customer)
- js/config.js               - ALL customer content
- media/VideoAndImages/      - hero video, hero posters, womenimage/, menimage/

## Before deploying (checklist)
1. js/config.js: set brand, city, phone, WhatsApp number, email, Instagram/Facebook, hours, prices, locations.
2. Replace "Your City" / "Aura" in the <title>, meta description, <h1> and JSON-LD block in index.html (SEO text is static on purpose).
3. Replace "www.yourdomain.com" in index.html, services.html, sitemap.xml, robots.txt.
4. Hero: video = media/VideoAndImages/mainpagevideo1.mp4 (keep under ~2 MB, no audio).
   hero-poster.avif (desktop) + hero-poster-mobile.avif (portrait, phones) are shown while the video loads
   or if it cannot play. If you rename them, also update the two <link rel="preload"> lines in index.html.
5. File names are case-sensitive on the live server: keep them exactly as in config.js.
6. config.js still has hello@yourdomain.com, the Instagram and Facebook links, and the dummy addresses and phone numbers for the 3 locations. Your WhatsApp number is already set.
7. "Your City" and "Aura" are still in the <title>, the description and the main heading in index.html. This text is fixed in the HTML on purpose, for Google.

## Deploy
Cloudflare Pages / Netlify / Vercel: upload the folder (no build command, output dir = root).
_headers adds security headers and caching (Cloudflare Pages and Netlify read it automatically).
