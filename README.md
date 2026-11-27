# National Unsubscribe Day

[UnsubscribeDay.com](https://unsubscribeday.com/) is an unofficial Black Friday observance and a year-round resource for cleaning up your email. The Astro site builds to static HTML and assets. The countdown, pledge, checklist, search helper, decision tool, and achievement generator run in the browser.

## Local development

Use Node.js 24. Install dependencies and start Astro.

```sh
npm install
npm run dev
```

Open the address Astro prints. Pagefind search becomes available in the production preview after indexing the built pages.

```sh
npm test
npm run build
node scripts/check-links.mjs
npm run preview
```

The tests cover Black Friday date calculations, local midnight rollover, provider-specific search generation, and decision-tool priority. After building, use the link checker to verify generated routes, assets, and anchors. GitHub Actions runs these checks on pull requests and pushes to main.

## Deploy to Cloudflare Pages

1. In Cloudflare, open **Workers & Pages**, create a **Pages** project, and connect [ChrisHammond/unsubscribeday](https://github.com/ChrisHammond/unsubscribeday).
2. Choose `main` as the production branch and use the repository root. Set the build command to `npm run build` and the output directory to `dist`. The project specifies Node 24 in `.node-version`. Set `NODE_VERSION=24` in build settings if the build image requires it.
3. Preview the resulting `pages.dev` URL. Open the guide index, check Pagefind results, and try the tools on a mobile viewport.
4. In the Pages project's custom domains settings, add `unsubscribeday.com`. Cloudflare requires its nameservers for the apex Pages domain. The domain registration can stay with its current registrar. If using `www`, redirect it to the apex so canonical URLs and shared links agree.

[Cloudflare's Astro setup](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)

GitHub Actions verifies the project, and Cloudflare's Git integration publishes the main branch. To host elsewhere, use the same build command and publish `dist`. The site needs no server-side adapter, database, account integration, or runtime secrets.

## Privacy and environment

Analytics is disabled unless the build environment contains `PUBLIC_PLAUSIBLE_DOMAIN=unsubscribeday.com`. Set that variable only after setting up a Plausible site. The privacy page reflects the build setting. Provider search inputs remain in the current page. Challenge progress, pledge, and checklist use localStorage. Social actions open the chosen service or the device's share sheet.

## Edit content and artwork

Guide articles live in `src/content/guides`. The Markdown filename is the URL slug. Every guide has a summary, last-reviewed date, FAQ, provider or safety references, and related slugs. Adding a guide also adds it to the catalog, RSS feed, sitemap, and Pagefind index when rebuilt.

Keep instructions scoped to the supported app or web version. The generator uses documented Gmail and Outlook.com query operators and plain keyword search for other providers. Some mobile apps, work accounts and phased rollouts expose different controls. The guides refer readers to provider documentation or to verified web controls when a precise mobile path could not be confirmed. The site uses the Black Friday convention for the observance and makes no claim about its founder or original date.

Social artwork is provided in square, landscape, and vertical PNGs under `public/social`. To regenerate it, run `python scripts/social.py` with Pillow installed. Routine site builds use the included PNGs and do not require Python.

## Preview checklist

- Test header navigation, article links, and the keyboard skip link at desktop and mobile widths.
- Change the browser date around Black Friday and confirm the countdown rolls forward after the observance.
- Try the count, pledge, reset, checklist, and downloads. Reload and check local persistence.
- Exercise all five decisions, and paste each suggested search into its labeled webmail provider.
- Run Lighthouse and keyboard checks. Check contrast and enable reduced motion to verify the hero and celebration respect it.

