/** Shared with AppShell localStorage keys so SSR and the client stay in sync. */
export const SIDEBAR_COLLAPSED_COOKIE = "brand-guide-sidebar-collapsed";
export const SIDEBAR_WIDTH_COOKIE = "brand-guide-sidenav-width";
export const DEFAULT_NAV_WIDTH = 248;

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function clampNavWidth(value: number): number | null {
  if (!Number.isFinite(value) || value < 200 || value > 360) return null;
  return value;
}

export function readSidebarPrefs(
  collapsed: string | undefined,
  width: string | undefined,
): { collapsed: boolean; navWidth: number; fromCookie: boolean } {
  const collapsedKnown = collapsed === "0" || collapsed === "1";
  const navWidth = clampNavWidth(Number(width));
  return {
    collapsed: collapsed === "1",
    navWidth: navWidth ?? DEFAULT_NAV_WIDTH,
    fromCookie: collapsedKnown || navWidth != null,
  };
}

/** Client only. Mirrors the cookie the server reads on the next request. */
export function writeSidebarCookie(name: string, value: string): void {
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax`;
}
