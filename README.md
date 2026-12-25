# Julie Rosoff's Website

The website of Julie Rosoff, Ph.D., clinical psychologist: [julierosoff.com](https://julierosoff.com).

## Getting Started

```bash
nvm use
npm install
npm start
```

| Command          | What it does                                         |
| ---------------- | ---------------------------------------------------- |
| `npm test`       | Runs the unit tests, then the smoke tests in browsers |
| `npm run build`  | Type checks and builds the site into `dist`          |
| `npm run lint`   | Lints everything                                     |
| `npm run format` | Formats everything                                   |

The smoke tests need browsers the first time: `npx playwright install chromium webkit`.

Pushing to `master` deploys. Cloudflare Pages builds and serves the site, and GitHub Actions runs the checks.

## How It Works

**To change any text, fee or insurance plan**, edit `site/content.ts`. The page, the structured data for search engines and `llms.txt` for AI assistants are all generated from it. The specialty pages, titles and descriptions are in `site/topics.ts`: add an entry there and the page, its links and the sitemap follow.

**The page** is written in React and rendered to plain HTML at build time. No JavaScript is sent to the browser, so it loads quickly and crawlers can read all of it.
