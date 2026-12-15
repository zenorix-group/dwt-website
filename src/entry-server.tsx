/**
 * Build-time prerender entry (see scripts/prerender.mjs).
 * Renders the page to static HTML so the hero paints before JavaScript runs;
 * src/main.tsx then hydrates it. Must render the same tree as main.tsx.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import App from "./App";
import type { Page } from "./data/navigation";

export function render(page: Page): string {
  return renderToString(
    <StrictMode>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <App page={page} />
        </MotionConfig>
      </LazyMotion>
    </StrictMode>,
  );
}
