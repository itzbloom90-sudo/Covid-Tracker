# COVID-19 Tracker

A responsive COVID-19 statistics tracker built with React (Next.js), pulling live data from the free [disease.sh](https://disease.sh) API. Styled with a soft medical/health theme — calming teals and blues, IBM Plex type, and an ECG pulse-line signature accent.

## Features
- Global and country-specific stats (infected, recovered, deaths)
- Animated counters (react-countup)
- Line chart of the last 120 days globally, bar chart for a selected country (Recharts)
- Country picker dropdown, populated live from the API
- Fully responsive

## Getting Started

Make sure Node.js is installed (https://nodejs.org — LTS version), then:

```bash
npm i
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
covid-tracker/
├── components/
│   ├── Header.js         # Title + pulse-line signature
│   ├── StatCards.js       # Infected / Recovered / Deaths cards
│   ├── CountryPicker.js   # Country dropdown
│   └── Chart.js           # Line chart (global) / Bar chart (country)
├── lib/
│   └── api.js             # disease.sh API calls
├── pages/
│   ├── _app.js
│   └── index.js
├── styles/
│   └── globals.css
├── public/
│   └── .nojekyll          # required for GitHub Pages to serve _next/ files
├── package.json
└── next.config.js
```

## Deploying to GitHub Pages

1. Update `next.config.js` — set `basePath` and `assetPrefix` to match your actual repo name (currently set to `/Covid-Tracker`).
2. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```
3. In your GitHub repo → Settings → Pages → Source: Deploy from a branch → Branch: `gh-pages` → `/ (root)`.

## Data Source
Live data from [disease.sh](https://disease.sh), a free, public COVID-19 API. Note that most sources (including this one) stopped actively updating case counts after official global tracking ended in 2023, but historical data and the API itself remain available for building and demoing apps like this one.
