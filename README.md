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
- [D3](https://d3js.org/) for color interpolation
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

Pages cannot set response headers, so the Content-Security-Policy that
`customHttp.yml` previously supplied on AWS Amplify now lives in a
`<meta http-equiv>` tag in `index.html`. The forecast is fetched from
`renevinaya.github.io/muc-pollen-forecast/`, which is the same origin as the
app, so only the LGL measurements API needs allowing explicitly.