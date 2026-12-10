# Pollen in Munich

A web app that displays current pollen levels and forecasts for Munich as an interactive bar chart. Supports German, English, Japanese, and Latin.

## Features

- Live pollen measurements from the last 16 hours (3-hour resolution)
- Pollen forecast for the next 12 hours (shown as striped bars)
- Stacked bar chart with per-species breakdown
- Language switcher (DE / EN / JA / LA)

## Tech Stack

- [Vue 3](https://vuejs.org/) + TypeScript
- [Chart.js](https://www.chartjs.org/) for charting
- [Bulma](https://bulma.io/) for styling
- [Vite](https://vitejs.dev/) for build tooling

## Data Sources

- [LGL Bayern](https://epin.lgl.bayern.de/) — real-time pollen measurements for Munich
- [muc-pollen-forecast](../muc-pollen-forecast) — ML-based pollen forecast generated from [PollenScience](https://pollenscience.eu), [Open-Meteo](https://open-meteo.com/), [DWD](https://www.dwd.de/), and [NASA ORNL DAAC (MODIS)](https://modis.ornl.gov/) data

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output is written to `dist/`.

## Deployment

Pushing to `main` triggers `.github/workflows/pages.yml`, which builds the app
and publishes `dist/` to GitHub Pages:

<https://renevinaya.github.io/muc-pollen/>

Because the site is served from a subpath, `vite.config.ts` sets
`base: '/muc-pollen/'`.

One-time setup: **Settings → Pages → Source: GitHub Actions**. This cannot be
automated — `GITHUB_TOKEN` is not permitted to create a Pages site.

## Dependency updates

Dependabot (`.github/dependabot.yml`) checks the npm packages and the workflow
actions every Monday. Minor and patch updates arrive as one grouped PR per
ecosystem; major updates get a PR each. TypeScript stays on 6.x, because
vue-tsc needs the JavaScript API that TypeScript 7 no longer ships.

`.github/workflows/dependabot.yml` builds every Dependabot PR (including the
`vue-tsc` type check) and, if the build passes, squash-merges minor and patch
updates and starts the Pages deployment. A merge made with `GITHUB_TOKEN` does
not trigger `pages.yml` on its own, so the workflow dispatches it. Major
updates stay open for review.

One-time setup: **Settings → Advanced Security → Dependabot security updates:
Enable**, so security fixes arrive as PRs right away instead of with the next
weekly run. They are merged the same way.

Pages cannot set response headers, so the Content-Security-Policy lives in a
`<meta http-equiv>` tag in `index.html`. The forecast is fetched from
`renevinaya.github.io/muc-pollen-forecast/`, which is the same origin as the
app, so only the LGL measurements API needs allowing explicitly.