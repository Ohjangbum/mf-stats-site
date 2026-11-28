// DataNusa views — one function per page. Each view returns HTML and,
// where it needs a chart, a mount function that draws on the canvas after
// the HTML is in the page. All figures come from data.js, with their
// source and year shown beside them.

import { COUNTRY, HEADLINES, GDP_GROWTH, POPULATION_HISTORY, SECTORS, EXPENDITURE, PROVINCES, ISLAND_GROUPS, WORLD, TRADE, SOURCES } from './data.js';
import { drawBarChart, drawHBarChart, drawLineChart } from './charts.js';

function sourceLine(source, year) {
  return `<p class="source">Source: ${source}, ${year}. Figures are the latest year each source publishes.</p>`;
}

function headlineCards() {
  return `<div class="cards">` + HEADLINES.map((h) => `
    <div class="card">
      <div class="label">${h.label}</div>
      <div class="value">${h.value}</div>
      <div class="note">${h.note}</div>
      <div class="source">${h.source}, ${h.year}</div>
    </div>`).join('') + `</div>`;
}

function linkList() {
  return `<div class="panel"><h3>Explore the numbers</h3>
    <p><a href="#/population">Population</a> — who lives here, where, and how fast it grows &nbsp;·&nbsp;
    <a href="#/economy">Economy</a> — GDP, sectors, spending and trade &nbsp;·&nbsp;
    <a href="#/regions">Regions</a> — the 38 provinces &nbsp;·&nbsp;
    <a href="#/compare">World comparison</a> — Indonesia against seven other countries</p></div>`;
}

// --- Overview -------------------------------------------------------------
export function viewOverview() {
  const html = `
    <h1>Indonesia in numbers</h1>
    <p class="lede">One page for the figures people actually look up: how many Indonesians
    there are, how big the economy is, and how fast both are moving. Every
    number names its source and year.</p>
    ${headlineCards()}
    <div class="two-col">
      <div class="panel">
        <h3>GDP growth, year on year</h3>
        <canvas class="chart" id="growth-chart"></canvas>
        <p class="chart-note">The 2020 dip is the pandemic recession; growth has held above 5% since 2022.</p>
        ${sourceLine(SOURCES.bps, 2024)}
      </div>
      <div class="panel">
        <h3>Population, 1960 – 2025</h3>
        <canvas class="chart" id="pop-chart"></canvas>
        <p class="chart-note">The population more than tripled in 65 years and is still growing by ${COUNTRY.annualGrowthPct}% a year (BPS, 2025).</p>
        ${sourceLine(SOURCES.bps, 2025)}
      </div>
    </div>
    <div class="callout"><p><strong>Indonesia at a glance:</strong> ${COUNTRY.provinces} provinces across
    ${COUNTRY.islands} islands, land area 1,904,569 km², capital ${COUNTRY.capital},
    currency the ${COUNTRY.currency}.</p></div>
    ${linkList()}`;
  return {
    html,
    mount() {
      drawLineChart(document.getElementById('growth-chart'), GDP_GROWTH.map((d) => String(d.year)), GDP_GROWTH.map((d) => d.value));
      drawBarChart(document.getElementById('pop-chart'), POPULATION_HISTORY.map((d) => String(d.year)), POPULATION_HISTORY.map((d) => d.value));
    },
  };
}

// --- Population -----------------------------------------------------------
export function viewPopulation() {
  const rows = PROVINCES.map((p) => `
    <tr><td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td>
    <td class="num">${p.population.toFixed(2)}</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`).join('');
  const html = `
    <h1>Population</h1>
    <p class="lede"><strong>284.44 million people</strong> at mid-2025 (BPS) — the world's
    fourth-largest population, after India, China and the United States. The median
    Indonesian is 29.7 years old.</p>
    <div class="panel">
      <h3>Population growth, 1960 – 2025</h3>
      <canvas class="chart" id="history-chart"></canvas>
      ${sourceLine(SOURCES.bps, 2025)}
    </div>
    <div class="panel">
      <h3>Largest provinces</h3>
      <canvas class="chart" id="province-chart"></canvas>
      <p class="chart-note">Java's three big provinces alone hold 131 million people — more than
      Japan. West Java, at 50.76 million, has more people than Spain.</p>
      ${sourceLine(SOURCES.bps, 2025)}
    </div>
    <div class="panel">
      <h3>Where people live</h3>
      <table>
        <thead><tr><th>Province</th><th>Capital</th><th>Island</th><th class="num">Population (M)</th><th class="num">Density /km²</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="chart-note">The ten largest provinces, mid-2025. Density is people per square kilometre of land.</p>
      ${sourceLine(SOURCES.bps, 2025)}
    </div>
    <div class="callout"><p><strong>Smallest province:</strong> South Papua, 549,700 people (mid-2025).
    <strong>Densest:</strong> Jakarta, 16,155 people per km². <strong>Largest by area:</strong>
    Central Kalimantan, 153,430 km².</p></div>`;
  return {
    html,
    mount() {
      drawBarChart(document.getElementById('history-chart'), POPULATION_HISTORY.map((d) => String(d.year)), POPULATION_HISTORY.map((d) => d.value));
      drawHBarChart(document.getElementById('province-chart'), PROVINCES.map((p) => p.name), PROVINCES.map((p) => p.population));
    },
  };
}

// --- Economy --------------------------------------------------------------
function sectorRows(list) {
  return list.map((s) => `<tr><td>${s.name}</td><td class="num">${s.share.toFixed(1)}%</td></tr>`).join('');
}

export function viewEconomy() {
  const html = `
    <h1>Economy</h1>
    <p class="lede">Southeast Asia's largest economy: GDP of <strong>$1.40 trillion</strong> in
    2024 (World Bank), ranked 16th in the world, growing 5.03% a year. GDP per
    capita is $4,925 — upper-middle income since 2023.</p>
    <div class="panel">
      <h3>What the economy makes — share of GDP</h3>
      <div class="tabs" role="tablist">
        <button class="tab active" data-view="sectors">By sector</button>
        <button class="tab" data-view="spending">By spending</button>
      </div>
      <canvas class="chart" id="sector-chart"></canvas>
      <p class="chart-note" id="sector-note">Manufacturing is the largest sector at 19.0% of GDP; agriculture is 12.6%.</p>
      ${sourceLine(SOURCES.bps, 2024)}
    </div>
    <div class="two-col">
      <div class="panel">
        <h3>By sector</h3>
        <table><thead><tr><th>Sector</th><th class="num">Share</th></tr></thead>
        <tbody>${sectorRows(SECTORS)}</tbody></table>
        ${sourceLine(SOURCES.bps, 2024)}
      </div>
      <div class="panel">
        <h3>By spending</h3>
        <table><thead><tr><th>Component</th><th class="num">Share</th></tr></thead>
        <tbody>${sectorRows(EXPENDITURE)}</tbody></table>
        <p class="chart-note">Household consumption is more than half of GDP — domestic demand drives growth.</p>
        ${sourceLine(SOURCES.bps, 2024)}
      </div>
    </div>
    <div class="panel">
      <h3>Trade &amp; living standards</h3>
      <div class="cards">${TRADE.map((t) => `
        <div class="card"><div class="label">${t.label}</div><div class="value" style="font-size:24px">${t.value}</div>
        <div class="source">${t.source}, ${t.year}</div></div>`).join('')}</div>
    </div>`;
  return {
    html,
    mount() {
      const canvas = document.getElementById('sector-chart');
      const note = document.getElementById('sector-note');
      // Sector names are long ("Agriculture, forestry & fishing"), so this
      // chart gets a wider label column than the default.
      const drawSectors = () => drawHBarChart(canvas, SECTORS.slice(0, 8).map((s) => s.name), SECTORS.slice(0, 8).map((s) => s.share), { labelWidth: 210 });
      const drawSpending = () => drawHBarChart(canvas, EXPENDITURE.map((s) => s.name), EXPENDITURE.map((s) => Math.abs(s.share)), { labelWidth: 210 });
      drawSectors();
      document.querySelectorAll('.tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
          tab.classList.add('active');
          if (tab.dataset.view === 'sectors') {
            drawSectors();
            note.textContent = 'Manufacturing is the largest sector at 19.0% of GDP; agriculture is 12.6%.';
          } else {
            drawSpending();
            note.textContent = 'Household consumption is 54.0% of GDP; imports are shown as a positive bar but subtract from GDP.';
          }
        });
      });
    },
  };
}

// --- Regions ---------------------------------------------------------------
export function viewRegions() {
  const groupCards = ISLAND_GROUPS.map((g) => `
    <div class="card"><div class="label">${g.name} · ${g.provinces} provinces</div>
    <div class="value">${g.population.toFixed(1)}M</div><div class="note">${g.note}</div></div>`).join('');
  const html = `
    <h1>Regions</h1>
    <p class="lede">Indonesia has <strong>38 provinces</strong> across seven island groups.
    Java holds 158.1 million people — 56% of the country — while the four
    new Papuan provinces created in 2022 are among the smallest.</p>
    <div class="cards">${groupCards}</div>
    <div class="panel">
      <h3>Find a province</h3>
      <input class="search" id="province-search" type="search" placeholder="Type a province name, capital or island…" aria-label="Search provinces">
      <table>
        <thead><tr><th>Province</th><th>Capital</th><th>Island</th><th class="num">Population (M)</th><th class="num">Density /km²</th></tr></thead>
        <tbody id="province-rows">
          ${PROVINCES.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td><td class="num">${p.population.toFixed(2)}</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`).join('')}
        </tbody>
      </table>
      <p class="chart-note">Ten largest provinces, mid-2025. Try searching "Java" or "Sumatra" to filter the table.</p>
      ${sourceLine(SOURCES.bps, 2025)}
    </div>`;
  return {
    html,
    mount() {
      const input = document.getElementById('province-search');
      const rows = Array.from(document.querySelectorAll('#province-rows tr'));
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        rows.forEach((row) => {
          row.style.display = q === '' || row.textContent.toLowerCase().includes(q) ? '' : 'none';
        });
      });
    },
  };
}

// --- World comparison ------------------------------------------------------
function worldRows(sortKey) {
  const sorted = [...WORLD].sort((a, b) => b[sortKey] - a[sortKey]);
  return sorted.map((w) => `
    <tr${w.country === 'Indonesia' ? ' class="you"' : ''}><td>${w.country}</td>
    <td class="num">${w.population.toLocaleString('en-US')}</td>
    <td class="num">$${w.gdp.toFixed(2)}T</td>
    <td class="num">$${w.perCapita.toLocaleString('en-US')}</td></tr>`).join('');
}

export function viewCompare() {
  const html = `
    <h1>Indonesia in the world</h1>
    <p class="lede">Fourth by people, sixteenth by economy. Indonesia's GDP per capita is
    far below the rich world — but its economy is bigger than the Netherlands'
    and larger than any other in Southeast Asia.</p>
    <div class="panel">
      <h3>Population, millions</h3>
      <canvas class="chart" id="pop-compare"></canvas>
      ${sourceLine(SOURCES.wdi, 2024)}
    </div>
    <div class="panel">
      <h3>GDP, US$ trillions</h3>
      <canvas class="chart" id="gdp-compare"></canvas>
      ${sourceLine(SOURCES.wdi, 2024)}
    </div>
    <div class="panel">
      <h3>Eight countries, side by side</h3>
      <p class="chart-note">Click a column heading to sort the table. Indonesia's row is highlighted.</p>
      <table>
        <thead><tr>
          <th>Country</th>
          <th class="num"><button class="sort-btn" data-sort="population">Population (M)</button></th>
          <th class="num"><button class="sort-btn" data-sort="gdp">GDP</button></th>
          <th class="num"><button class="sort-btn" data-sort="perCapita">GDP per capita</button></th>
        </tr></thead>
        <tbody id="world-rows">${worldRows('population')}</tbody>
      </table>
      ${sourceLine(SOURCES.wdi, 2024)}
    </div>
    <div class="callout"><p><strong>How to read it:</strong> population rank and GDP rank differ —
    Indonesia is 4th by people but 16th by GDP, so GDP per capita ($4,925) ranks
    around 140th. China shows the reverse pattern at the top: 2nd by GDP, 1st by people.</p></div>`;
  return {
    html,
    mount() {
      const highlight = WORLD.findIndex((w) => w.country === 'Indonesia');
      drawHBarChart(document.getElementById('pop-compare'), WORLD.map((w) => w.country), WORLD.map((w) => w.population), { highlight });
      drawHBarChart(document.getElementById('gdp-compare'), WORLD.map((w) => w.country), WORLD.map((w) => w.gdp), { highlight });
      document.querySelectorAll('.sort-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.getElementById('world-rows').innerHTML = worldRows(btn.dataset.sort);
        });
      });
    },
  };
}

// --- Sources ---------------------------------------------------------------
export function viewSources() {
  const html = `
    <h1>Sources &amp; method</h1>
    <p class="lede">Every figure on this site names its source and year where it appears.
    Figures are the latest year each source publishes; nothing is projected by us.</p>
    <div class="panel">
      <h3>Where the numbers come from</h3>
      <table>
        <thead><tr><th>Source</th><th>What it supplies</th></tr></thead>
        <tbody>
          <tr><td>BPS — Statistics Indonesia</td><td>Population (mid-2025 projection, 284.44M), provincial populations, GDP growth, inflation, unemployment, poverty, sector and spending shares of GDP.</td></tr>
          <tr><td>World Bank, World Development Indicators</td><td>GDP and GDP per capita in current US dollars, GDP (PPP), life expectancy, and all world-comparison figures (2024).</td></tr>
          <tr><td>UN World Population Prospects 2024</td><td>Median age (29.7 years) and the world population ranking context.</td></tr>
          <tr><td>CIA World Factbook</td><td>Exports, imports and FDI inflows for 2024.</td></tr>
        </tbody>
      </table>
    </div>
    <div class="panel">
      <h3>How to read the figures</h3>
      <p>Population for 2025 is a BPS mid-year projection based on the 2020 census, not a
      new headcount. GDP in US dollars uses the official exchange rate, so it moves with
      the rupiah. Sector shares are nominal (current-price) shares of GDP. Provincial
      populations are mid-2025 BPS estimates; densities use each province's land area.</p>
      <p>Data checked and compiled in November 2026. If a source revises a figure, the
      revised value is the right one — check the source before quoting a number.</p>
    </div>`;
  return { html, mount() {} };
}

export const VIEWS = {
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/regions': viewRegions,
  '/compare': viewCompare,
  '/sources': viewSources,
};
