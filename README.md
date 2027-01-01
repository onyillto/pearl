# Pearl Apartments & Suites

Client-side Vue 3 website built with Vite, Vue Router and Tailwind CSS. There is no backend.

```sh
npm install
npm run dev      # local development
npm run build    # production files in dist/
npm run preview  # serve the production build
```

- Company details, navigation and values: `src/data/site.js`
- Service pages and FAQs: `src/data/services.js`
- Property and shortlet listings: `src/data/listings.js` (everything in it is public)
- Gallery and page photos: `src/data/photos.js`, with files in `public/photos/`
- Listing photos: `public/listings/<reference>/`
- Colours and fonts: `src/assets/main.css`
- Pages and page titles: `src/router/index.js`

Fake listings from `src/data/demoListings.js` appear only with `npm run dev`, never in a production build.

- Location pages such as `/property-in-lagos`: `src/data/cities.js`

## Search engines

`npm run build` writes every page as finished HTML (`scripts/prerender.mjs`), so Google can read it straight away.

1. Set `url` in `src/data/site.js` to the live address. This turns on the sitemap, canonical links, share images and business details.
2. Add the Google Search Console code as `googleVerification` in the same file.
3. Build, publish `dist/`, then submit `/sitemap.xml` in Search Console.

The host should serve `services/index.html` for `/services`, and `404.html` with a 404 status for unknown paths. Most
static hosts do this already. Do not send unknown paths to `index.html`.
