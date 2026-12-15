// Injects the server-rendered pages into dist/index.html and dist/services/index.html after `vite build`.
// Run via `npm run build`. No extra dependencies.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const { render } = await import(pathToFileURL(`${root}dist-ssr/entry-server.js`).href);

const pages = [
  { page: "home", file: "dist/index.html" },
  { page: "services", file: "dist/services/index.html" },
];

for (const { page, file } of pages) {
  const path = `${root}${file}`;
  const template = await readFile(path, "utf8");
  const marker = `<div id="root" data-page="${page}"></div>`;
  if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in ${file}`);
  await writeFile(path, template.replace(marker, `<div id="root" data-page="${page}">${render(page)}</div>`));
  console.log(`prerender: ${file} written`);
}
await rm(`${root}dist-ssr`, { recursive: true, force: true });
