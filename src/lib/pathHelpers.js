import { LOCALE_CODES } from "data/i18n/routes";
import { ADS_LANDING_PATHS } from "lib/seoConfig";

/**
 * Funnel / thin / paid-landing paths where the lead popup must not arm.
 * Matched after the locale prefix is removed, with or without a trailing slash.
 */
export const LEAD_POPUP_EXCLUDED_PATHS = [
  "/thank-you",
  "/contact",
  "/estimate",
  "/planner",
  "/timeline",
  "/appointment",
  "/discuss-project",
  "/pricing/calculator",
  "/login",
  "/portfolio",
  "/team",
  ...ADS_LANDING_PATHS,
];

const NOT_FOUND_PATHS = new Set(["/_not-found", "/404", "/not-found"]);

export function normalizePathname(pathname) {
  if (pathname == null) return "";
  let path = String(pathname).split("?")[0].split("#")[0];
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}

/** Drop /es, /pt, /ar, /id, /hi so localized copies use the same rules. */
export function pathWithoutLocale(pathname) {
  const path = normalizePathname(pathname);
  const parts = path.split("/");
  if (parts[1] && LOCALE_CODES.includes(parts[1])) {
    const rest = `/${parts.slice(2).join("/")}`;
    return normalizePathname(rest);
  }
  return path;
}

export function isNotFoundPath(pathname) {
  const path = normalizePathname(pathname);
  return (
    NOT_FOUND_PATHS.has(path) || NOT_FOUND_PATHS.has(pathWithoutLocale(pathname))
  );
}

/** Contact/quote funnel, thin pages, paid landings, and 404 routes. */
export function isLeadPopupExcludedPath(pathname) {
  if (pathname == null || pathname === "") return false;
  if (isNotFoundPath(pathname)) return true;
  const path = pathWithoutLocale(pathname);
  return LEAD_POPUP_EXCLUDED_PATHS.some(
    (excluded) => path === excluded || path.startsWith(`${excluded}/`)
  );
}
