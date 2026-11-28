import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distIndexPath = path.join(rootDir, 'dist', 'index.html');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const { renderLandingHtml } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = renderLandingHtml();
const htmlTemplate = fs.readFileSync(distIndexPath, 'utf-8');

const injectedHtml = htmlTemplate.replace(
  '<div id="root"></div>',
  `<div id="root">${appHtml}</div>`
);

if (injectedHtml === htmlTemplate) {
  throw new Error('Failed to locate <div id="root"></div> placeholder in dist/index.html');
}

fs.writeFileSync(distIndexPath, injectedHtml, 'utf-8');
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('Pre-rendered LandingPage HTML into dist/index.html');
