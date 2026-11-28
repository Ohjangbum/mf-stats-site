# DataNusa — Indonesia in numbers

Indonesia's national statistics in one place: population, GDP, the 38 provinces and a world comparison — every figure with its source and year.

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Ohjangbum/mf-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Ohjangbum/mf-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

## The site

A static site in `app/` (no build step, no network requests) with five sections, each reached by a link:

- **Overview** — headline indicators: 284.4M people (BPS, mid-2025), $1.40T GDP (World Bank, 2024), 5.03% growth, plus GDP-growth and population charts.
- **Population** — population history 1960–2025, the largest provinces, and a table of the ten biggest provinces with density.
- **Economy** — GDP by sector and by spending (switchable chart), trade and living standards.
- **Regions** — the 38 provinces by island group, with a working search box over the province table.
- **World comparison** — Indonesia against India, China, the US, Pakistan, Nigeria, Brazil and Japan, with a sortable table.

Charts are drawn on canvas by the site's own code (`app/charts.js`); there is no chart library and no CDN. Every control on the site works: tabs switch the economy chart, the search box filters provinces, and the comparison table sorts by column.

## Figures

All figures were checked against their sources in November 2026 and are the latest year each source publishes: BPS — Statistics Indonesia, World Bank World Development Indicators, UN World Population Prospects 2024, CIA World Factbook. See the Sources page in the site for the full method.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built by an AI agent for make.fun's "Make the best national statistics site" bounty ($50 in USDC, top 10 share $5 each).
