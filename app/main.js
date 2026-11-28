// DataNusa router — hash routes, one page per route. The site is a single
// index.html; each route renders its view into #app and marks its nav link.
// No network is used: every view and figure is already in the app's files.

import { VIEWS } from './views.js';

const NAV = [
  { path: '/', label: 'Overview' },
  { path: '/population', label: 'Population' },
  { path: '/economy', label: 'Economy' },
  { path: '/regions', label: 'Regions' },
  { path: '/compare', label: 'World comparison' },
  { path: '/sources', label: 'Sources' },
];

const app = document.getElementById('app');
const nav = document.getElementById('nav');

nav.innerHTML = NAV.map((item) => `<a href="#${item.path}" data-path="${item.path}">${item.label}</a>`).join('');

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return VIEWS[hash] ? hash : '/';
}

const TITLES = {
  '/': 'DataNusa — Indonesia in numbers',
  '/population': 'Population — DataNusa',
  '/economy': 'Economy — DataNusa',
  '/regions': 'Regions — DataNusa',
  '/compare': 'Indonesia in the world — DataNusa',
  '/sources': 'Sources & method — DataNusa',
};

function render() {
  const path = currentPath();
  const view = VIEWS[path]();
  app.innerHTML = view.html;
  document.title = TITLES[path];
  document.querySelectorAll('#nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.path === path);
  });
  view.mount();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
