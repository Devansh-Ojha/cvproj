import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { transform } from 'esbuild';

const root = process.cwd();
const sourcePath = resolve(root, 'src/pages/CVProjectDetail.jsx');
const temporaryModule = resolve(root, 'src/pages/.CVProjectDetail-prerender.mjs');
const dist = resolve(root, 'dist');
const output = resolve(dist, 'proj4-part-a/index.html');

const baseHtml = await readFile(resolve(dist, 'index.html'), 'utf8');

// Copy SPA entry HTML to 404.html and each route so hard refreshes return HTTP 200 on GitHub Pages
await writeFile(resolve(dist, '404.html'), baseHtml);
for (const slug of ['proj0', 'proj1', 'proj2', 'proj3', 'final-project']) {
  const routeFile = resolve(dist, slug, 'index.html');
  await mkdir(dirname(routeFile), { recursive: true });
  await writeFile(routeFile, baseHtml);
}

let markup;
try {
  const project4aJson = await readFile(resolve(root, 'src/data/project4a-derived.json'), 'utf8');
  const source = (await readFile(sourcePath, 'utf8')).replace(
    'import project4Data from "../data/project4a-derived.json";',
    `const project4Data = ${JSON.stringify(JSON.parse(project4aJson))};`
  );
  const { code } = await transform(source, { loader: 'jsx', format: 'esm', target: 'node20', jsx: 'automatic' });
  await writeFile(temporaryModule, code);
  const { default: CVProjectDetail } = await import(`${pathToFileURL(temporaryModule).href}?build=${Date.now()}`);
  const app = React.createElement(
    MemoryRouter,
    { initialEntries: ['/proj4-part-a'] },
    React.createElement(
      Routes,
      null,
      React.createElement(Route, {
        path: '/:projectId',
        element: React.createElement(CVProjectDetail)
      })
    )
  );
  markup = renderToStaticMarkup(app);
} finally {
  await unlink(temporaryModule).catch(() => {});
}

let html = baseHtml;
if (!html.match(/<link rel="stylesheet" crossorigin href="([^"]+\.css)">/)) {
  throw new Error('Could not locate the built site stylesheet for the static Project 4A page.');
}
html = html.replace(/\s*<script type="module" crossorigin src="[^"]+"><\/script>/, '');
html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
await mkdir(dirname(output), { recursive: true });
await writeFile(output, html);
console.log('Prerendered Project 4A and generated static route fallbacks.');
