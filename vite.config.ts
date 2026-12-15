import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": r("./src") } },
  // Two static pages: "/" and "/services/". Both are prerendered by scripts/prerender.mjs.
  build: { rollupOptions: { input: { main: r("./index.html"), services: r("./services/index.html") } } },
});
