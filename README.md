# catiecreglow

Author site for Catie Creglow, built with [Astro](https://astro.build) in the "E-ink Feathered" paper-and-ink style.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where things live

| What | File |
| --- | --- |
| Name, tagline, socials, newsletter form | `src/data/site.ts` |
| Christmas book and Westridge series copy | `src/data/books.ts` |
| Colors, fonts, shared styles | `src/styles/global.css` |
| Ink and paper-grain SVG filters | `src/components/InkFilters.astro` |
| Homepage | `src/pages/index.astro` |

To add a real cover, drop the image in `src/assets/`, import it in `src/data/books.ts`, and set `cover`.

## Newsletter

Signups go to [Kit](https://kit.com). The form stays disabled until `site.newsletter.kitFormId` in `src/data/site.ts` holds the Kit form ID (Kit > the form > Publish > HTML, the number in `action=".../forms/<ID>/subscriptions"`). Subscribers land on Kit's thank-you page after signing up; set its redirect in the form's settings.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`. In the repo, set **Settings → Pages → Source** to **GitHub Actions**.

While it lives at `<user>.github.io/catiecreglow`, the workflow sets `BASE_PATH=/catiecreglow`. When a custom domain is pointed at Pages, remove `BASE_PATH` and set `SITE` to the domain.

## Blog later

Add a content collection in `src/content.config.ts` and Markdown posts under `src/content/blog/`, then a `src/pages/blog/` route. No other changes needed.
