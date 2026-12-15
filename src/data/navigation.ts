export type Page = "home" | "services";

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "packages", label: "Tour Packages" },
  { id: "contact", label: "Contact" },
] as const;

/** Path of the full Services page. */
export const SERVICES_PATH = "/services/";

/**
 * Resolves a section link for the current page.
 * - "Services" always opens the Services page.
 * - "Contact" scrolls to the footer, which exists on every page.
 * - Other sections live on the home page: same-page anchor at home, "/#id" elsewhere.
 */
export function navHref(id: string, page: Page): string {
  if (id === "services") return SERVICES_PATH;
  if (id === "contact") return "#contact";
  if (page === "home") return `#${id}`;
  return id === "home" ? "/" : `/#${id}`;
}
