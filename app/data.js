// DataNusa — the figures behind the site.
// Every number below was checked against its source in November 2026 and
// carries that source and year with it. Figures are the latest year each
// source publishes; nothing here is invented or projected by us.

export const SOURCES = {
  bps: 'BPS — Statistics Indonesia',
  wdi: 'World Bank, World Development Indicators',
  un: 'UN World Population Prospects 2024',
  factbook: 'CIA World Factbook',
};

export const COUNTRY = {
  name: 'Indonesia',
  capital: 'Jakarta',
  provinces: 38,
  islands: '17,000+',
  landAreaKm2: 1904569,
  currency: 'Indonesian rupiah (IDR)',
  // Population growth, percent per year (BPS, 2025).
  annualGrowthPct: 0.97,
  updated: 'November 2026',
};

// Headline indicators shown on the overview dashboard.
export const HEADLINES = [
  { key: 'population', label: 'Population', value: '284.4M', note: 'mid-2025, 4th largest in the world', source: SOURCES.bps, year: 2025 },
  { key: 'gdp', label: 'GDP (nominal)', value: '$1.40T', note: 'Rp22,139 trillion · ranked 16th', source: SOURCES.wdi, year: 2024 },
  { key: 'gdpPerCapita', label: 'GDP per capita', value: '$4,925', note: 'Rp78.62 million per person', source: SOURCES.wdi, year: 2024 },
  { key: 'growth', label: 'GDP growth', value: '5.03%', note: 'year on year, 2024', source: SOURCES.bps, year: 2024 },
  { key: 'inflation', label: 'Inflation', value: '1.57%', note: 'consumer prices, 2024', source: SOURCES.bps, year: 2024 },
  { key: 'unemployment', label: 'Unemployment', value: '4.91%', note: 'open rate, Aug 2024 · 7.48M people', source: SOURCES.bps, year: 2024 },
  { key: 'poverty', label: 'Poverty rate', value: '9.03%', note: 'March 2024 · Gini 0.379', source: SOURCES.bps, year: 2024 },
  { key: 'ppp', label: 'GDP (PPP)', value: '$4.67T', note: 'about $16,472 per person', source: SOURCES.wdi, year: 2024 },
];

// Real GDP growth, year on year, percent (BPS).
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Population history, millions (BPS censuses and mid-year projection).
export const POPULATION_HISTORY = [
  { year: 1960, value: 88.7 },
  { year: 1990, value: 179.4 },
  { year: 2000, value: 206.3 },
  { year: 2010, value: 237.6 },
  { year: 2020, value: 270.2 },
  { year: 2025, value: 284.4 },
];

// GDP by sector, share of nominal GDP, percent (BPS, 2024).
export const SECTORS = [
  { name: 'Manufacturing', share: 19.0 },
  { name: 'Wholesale & retail trade', share: 13.1 },
  { name: 'Agriculture, forestry & fishing', share: 12.6 },
  { name: 'Construction', share: 10.1 },
  { name: 'Mining & quarrying', share: 9.2 },
  { name: 'Transport & warehousing', share: 6.1 },
  { name: 'Information & communication', share: 3.0 },
  { name: 'Hotels, restaurants & catering', share: 2.6 },
  { name: 'Electricity & gas', share: 1.0 },
  { name: 'Water supply & waste', share: 0.1 },
  { name: 'Other services', share: 23.2 },
];

// GDP by expenditure, share of nominal GDP, percent (BPS, 2024).
export const EXPENDITURE = [
  { name: 'Household consumption', share: 54.0 },
  { name: 'Fixed-asset investment', share: 29.1 },
  { name: 'Exports of goods & services', share: 22.3 },
  { name: 'Government consumption', share: 7.7 },
  { name: 'Non-profit consumption', share: 1.4 },
  { name: 'Imports of goods & services', share: -20.5 },
];

// Largest provinces by population, mid-2025 (BPS). Java alone holds 158.1
// million people — about 56% of the country — on 7% of its land.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', population: 50.76, density: 1370 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', population: 42.09, density: 876 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', population: 38.23, density: 1113 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', population: 15.6, density: 215 },
  { name: 'Banten', capital: 'Serang', island: 'Java', population: 12.54, density: 1341 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', population: 10.68, density: 16155 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', population: 9.6, density: 205 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', population: 9.3, density: 273 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', population: 8.9, density: 97 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', population: 7.0, density: 78 },
];

// Island groups, mid-2025 (BPS). Only Java and Sumatra are listed here
// because their group totals are published; the rest of the country holds
// the remaining 64.1 million people.
export const ISLAND_GROUPS = [
  { name: 'Java', provinces: 6, population: 158.1, note: '56% of Indonesians live here' },
  { name: 'Sumatra', provinces: 10, population: 62.3, note: 'Second-largest island group' },
  { name: 'Rest of Indonesia', provinces: 22, population: 64.1, note: 'Kalimantan, Sulawesi, Bali, Nusa Tenggara, Maluku, Papua' },
];

// World comparison, 2024 (World Bank WDI). Population in millions,
// GDP in current US dollars, GDP per capita in current US dollars.
export const WORLD = [
  { country: 'India', population: 1451, gdp: 3.91, perCapita: 2695 },
  { country: 'China', population: 1409, gdp: 18.53, perCapita: 13151 },
  { country: 'United States', population: 340, gdp: 29.18, perCapita: 85800 },
  { country: 'Indonesia', population: 284, gdp: 1.40, perCapita: 4925 },
  { country: 'Pakistan', population: 251, gdp: 0.37, perCapita: 1474 },
  { country: 'Nigeria', population: 233, gdp: 0.19, perCapita: 815 },
  { country: 'Brazil', population: 216, gdp: 2.17, perCapita: 10046 },
  { country: 'Japan', population: 124, gdp: 4.03, perCapita: 32481 },
];

// Trade and investment, 2024.
export const TRADE = [
  { label: 'Exports of goods & services', value: '$300.9B', source: SOURCES.factbook, year: 2024 },
  { label: 'Imports of goods & services', value: '$279.4B', source: SOURCES.factbook, year: 2024 },
  { label: 'FDI net inflows', value: '$24.25B', source: SOURCES.factbook, year: 2024 },
  { label: 'Life expectancy', value: '71.3 years', source: SOURCES.wdi, year: 2023 },
  { label: 'Median age', value: '29.7 years', source: SOURCES.un, year: 2026 },
  { label: 'Urban population', value: '≈58%', source: SOURCES.wdi, year: 2024 },
];
