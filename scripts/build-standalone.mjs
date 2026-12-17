import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CLIENT_DIR = path.join(ROOT_DIR, 'client');
const ROOT_ASSETS_DIR = path.join(ROOT_DIR, 'assets');
const PUBLIC_ASSETS_DIR = path.join(CLIENT_DIR, 'public', 'assets');

const require = createRequire(import.meta.url);
const esbuildPath = require.resolve('esbuild', { paths: [path.join(CLIENT_DIR, 'node_modules')] });
const esbuild = await import(`file:///${esbuildPath.replace(/\\/g, '/')}`);

async function run() {
  fs.mkdirSync(ROOT_ASSETS_DIR, { recursive: true });

  // 1. Copy all generated image assets to root ./assets/
  if (fs.existsSync(PUBLIC_ASSETS_DIR)) {
    for (const file of fs.readdirSync(PUBLIC_ASSETS_DIR)) {
      fs.copyFileSync(path.join(PUBLIC_ASSETS_DIR, file), path.join(ROOT_ASSETS_DIR, file));
    }
  }

  // 2. Bundle React app into non-module IIFE JS + CSS so double-clicking root index.html works via file://
  await esbuild.build({
    entryPoints: [path.join(CLIENT_DIR, 'src', 'main.jsx')],
    outfile: path.join(ROOT_ASSETS_DIR, 'app.bundle.js'),
    bundle: true,
    minify: true,
    format: 'iife',
    jsx: 'automatic',
    platform: 'browser',
    target: ['es2020'],
    define: {
      'process.env.NODE_ENV': '"production"'
    },
    nodePaths: [path.join(CLIENT_DIR, 'node_modules')]
  });

  // esbuild emits app.bundle.css alongside app.bundle.js automatically
  const rootHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>AGENTATHON 2027 — Don't Just Use AI. Build Agents.</title>
    <meta
      name="description"
      content="AGENTATHON 2027 — An open-innovation AI Agent hackathon challenging students to design autonomous systems that reason, decide, and execute."
    />
    <link
      rel="icon"
      type="image/svg+xml"
      href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='%23071224'/><rect x='2' y='2' width='28' height='28' rx='5' fill='none' stroke='%233FA2FF' stroke-width='2'/><text x='7' y='23' font-family='Arial Black, sans-serif' font-size='20' fill='%233FA2FF'>A</text></svg>"
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Barlow+Condensed:ital,wght@0,600;0,700;1,800&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,900&family=Roboto:ital,wght@0,400;0,500;0,700;1,900&family=Space+Grotesk:wght@500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="./assets/app.bundle.css" />
    <script defer src="./assets/app.bundle.js"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`;

  fs.writeFileSync(path.join(ROOT_DIR, 'index.html'), rootHtml, 'utf8');
  console.log('[STANDALONE] Built root index.html + ./assets/app.bundle.js + ./assets/app.bundle.css');
}

run().catch((err) => {
  console.error('[STANDALONE] Build failed:', err);
  process.exit(1);
});
