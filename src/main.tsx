import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { LazyMotion, MotionConfig } from "motion/react";
import App from "./App";
import type { Page } from "./data/navigation";
import "./styles/index.css";

/** Animation features are code-split and loaded after first paint. */
const loadFeatures = () => import("./lib/motionFeatures").then((mod) => mod.default);

const root = document.getElementById("root")!;
// Each HTML entry sets data-page on #root (index.html → home, services/index.html → services).
const page: Page = root.dataset.page === "services" ? "services" : "home";

const tree = (
  <StrictMode>
    {/* LazyMotion + `m` components keep the animation bundle small; `strict` forbids the heavy `motion.*` API.
        reducedMotion="user" makes every animation honour prefers-reduced-motion.
        Keep this tree identical to src/entry-server.tsx. */}
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <App page={page} />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>
);

// Production HTML is prerendered (scripts/prerender.mjs) → hydrate. Dev server serves an empty root → render.
if (root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);
