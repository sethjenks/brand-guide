"use client";

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD — SideNav collapse / expand
 *
 * Read top-to-bottom. Each `at` value is ms after toggle.
 *
 *    0ms   rail width springs toward collapsed / expanded
 *    0ms   brand heading fades + slides with the rail
 *   40ms   chapter groups fade + slide in (stagger 30ms)
 * ───────────────────────────────────────────────────────── */

import { AppShell as AstryxAppShell } from "@astryxdesign/core/AppShell";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import { Section } from "@astryxdesign/core/Section";
import { HStack } from "@astryxdesign/core/HStack";
import {
  SideNav,
  SideNavCollapseButton,
  SideNavHeading,
  SideNavItem,
} from "@astryxdesign/core/SideNav";
import { VStack } from "@astryxdesign/core/VStack";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { flattenNavSectionIds, type GuideMode } from "@/lib/nav";
import type { NavGroup, NavItem } from "@/lib/brand-types";
import { GUIDE_NARROW_QUERY } from "@/lib/guide-narrow";
import {
  clampNavWidth,
  DEFAULT_NAV_WIDTH,
  SIDEBAR_COLLAPSED_COOKIE,
  SIDEBAR_WIDTH_COOKIE,
  writeSidebarCookie,
} from "@/lib/sidebar-prefs";
import type {
  ChapterStatusAggregate,
  SectionStatus,
  SectionStatusMap,
} from "@/lib/section-status-ui";
import { sectionNeedsWork, worse } from "@/lib/section-status-ui";
import { SectionStatusShape } from "@/components/SectionStatusShape";

type AppShellProps = {
  brandName: string;
  groups: readonly NavGroup[];
  children: ReactNode;
  /** Product mode — Define (guide) or Create (workspace). */
  mode?: GuideMode;
  /** Per GUIDE_NAV leaf customization status (ok leaves omit indicator). */
  sectionStatusById?: SectionStatusMap;
  /** Chapter rollups for muted need-work counts on group rows. */
  chapterStatus?: readonly ChapterStatusAggregate[];
  /**
   * When true (starter kit), only chapter rows show status marks —
   * leaf shapes stay off so the TOC reads as a brand book, not a checklist.
   */
  quietLeafStatus?: boolean;
  /** SSR sidebar state from the preference cookie. */
  initialCollapsed?: boolean;
  initialNavWidth?: number;
  /** When false, migrate a legacy localStorage value once, then persist the cookie. */
  sidebarPrefsFromCookie?: boolean;
};

function NavStatusEnd({
  status,
  count,
}: {
  status?: SectionStatus;
  count?: number;
}) {
  const needsWork = sectionNeedsWork(status) || (count != null && count > 0);
  if (!needsWork) return null;
  return (
    <span className="nav-status-end">
      {count != null && count > 0 ? (
        <span className="nav-status-count" aria-label={`${count} need work`}>
          {count}
        </span>
      ) : null}
      <SectionStatusShape
        status={sectionNeedsWork(status) ? status : "empty"}
        size="sm"
      />
    </span>
  );
}

function itemNeedsWorkStatus(
  item: NavItem,
  byId: SectionStatusMap | undefined,
): { status: SectionStatus; count: number } {
  if (!byId) return { status: "ok", count: 0 };
  let count = 0;
  let worst: SectionStatus = byId[item.id] ?? "ok";
  if (sectionNeedsWork(worst)) count += 1;
  for (const child of item.children ?? []) {
    const childStatus = byId[child.id] ?? "ok";
    if (sectionNeedsWork(childStatus)) {
      count += 1;
      worst = worse(worst, childStatus);
    }
  }
  return {
    status: count > 0 && worst === "ok" ? "empty" : worst,
    count,
  };
}

/** Hero / setup at the top of the guide (`GuideHero` id). */
const TOP_SECTION_ID = "top";
const SCROLL_OFFSET_PX = 96;
/** Matches Astryx `--spacing-12` collapsed rail. */
const COLLAPSED_NAV_WIDTH = 48;

const TIMING = {
  heading: 0, // brand heading fades with the rail
  items: 40, // nav items start shortly after
};

const NAV_RAIL = {
  spring: {
    type: "spring",
    stiffness: 380,
    damping: 36,
    mass: 0.85,
  } satisfies Transition,
};

const NAV_CONTENT = {
  offsetX: 10, // px items slide from when entering
  stagger: 0.03, // seconds between each top-level group
  spring: {
    type: "spring",
    stiffness: 420,
    damping: 34,
    mass: 0.7,
  } satisfies Transition,
};

function groupOwnsActive(group: NavGroup, activeId: string): boolean {
  if (activeId === group.id) return true;
  if (activeId.startsWith(`${group.id}-`)) return true;
  return group.items.some(
    (item) =>
      item.id === activeId ||
      Boolean(item.children?.some((child) => child.id === activeId)),
  );
}

function isItemActive(item: NavItem, activeId: string): boolean {
  if (item.id === activeId) return true;
  return Boolean(item.children?.some((child) => child.id === activeId));
}

export function AppShell({
  brandName,
  groups,
  children,
  mode = "define",
  sectionStatusById,
  chapterStatus,
  quietLeafStatus = false,
  initialCollapsed = false,
  initialNavWidth = DEFAULT_NAV_WIDTH,
  sidebarPrefsFromCookie = false,
}: AppShellProps) {
  const isDefine = mode === "define";
  const sectionIds = useMemo(
    () => (isDefine ? flattenNavSectionIds(groups) : []),
    [groups, isDefine],
  );
  const spyIds = useMemo(
    () => (isDefine ? [TOP_SECTION_ID, ...sectionIds] : []),
    [isDefine, sectionIds],
  );
  const chapterById = useMemo(() => {
    const map = new Map<string, ChapterStatusAggregate>();
    if (!isDefine) return map;
    for (const chapter of chapterStatus ?? []) {
      map.set(chapter.id, chapter);
    }
    return map;
  }, [chapterStatus, isDefine]);
  const reduceMotion = useReducedMotion();
  const isNarrow = useMediaQuery(GUIDE_NARROW_QUERY);

  const [activeId, setActiveId] = useState<string>(
    isDefine ? TOP_SECTION_ID : (groups[0]?.items[0]?.id ?? groups[0]?.id ?? ""),
  );
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [navWidth, setNavWidth] = useState(initialNavWidth);
  /** Spring only on collapse toggle; resize stays 1:1 with the drag. */
  const [railTransition, setRailTransition] = useState<Transition>({
    duration: 0,
  });
  const [openGroupIds, setOpenGroupIds] = useState<ReadonlySet<string>>(
    () => new Set(groups[0] ? [groups[0].id] : []),
  );
  /** False until a missing cookie is reconciled with legacy localStorage. */
  const [prefsReady, setPrefsReady] = useState(sidebarPrefsFromCookie);

  const onCollapsedChange = useCallback(
    (next: boolean) => {
      setRailTransition(reduceMotion ? { duration: 0 } : NAV_RAIL.spring);
      setCollapsed(next);
    },
    [reduceMotion],
  );

  // Cookie is the SSR source. One mount migrates a pre-cookie localStorage value.
  // Do not use SideNav autoSaveId — it can rehydrate a collapsed width of 0.
  useEffect(() => {
    if (prefsReady) return;
    const savedCollapsed = window.localStorage.getItem(SIDEBAR_COLLAPSED_COOKIE);
    const savedWidth = clampNavWidth(
      Number(window.localStorage.getItem(SIDEBAR_WIDTH_COOKIE)),
    );
    if (savedCollapsed === "0" || savedCollapsed === "1") {
      setCollapsed(savedCollapsed === "1");
    }
    if (savedWidth != null) setNavWidth(savedWidth);
    setPrefsReady(true);
  }, [prefsReady]);

  useEffect(() => {
    if (!prefsReady) return;
    const value = collapsed ? "1" : "0";
    window.localStorage.setItem(SIDEBAR_COLLAPSED_COOKIE, value);
    writeSidebarCookie(SIDEBAR_COLLAPSED_COOKIE, value);
  }, [collapsed, prefsReady]);

  useEffect(() => {
    if (!prefsReady) return;
    const value = String(navWidth);
    window.localStorage.setItem(SIDEBAR_WIDTH_COOKIE, value);
    writeSidebarCookie(SIDEBAR_WIDTH_COOKIE, value);
  }, [navWidth, prefsReady]);

  // Keep the chapter accordion open for the active hash / scroll target.
  useEffect(() => {
    if (!isDefine) return;
    const owner = groups.find((group) => groupOwnsActive(group, activeId));
    if (!owner) return;
    setOpenGroupIds((prev) => {
      if (prev.has(owner.id)) return prev;
      const next = new Set(prev);
      next.add(owner.id);
      return next;
    });
  }, [activeId, groups, isDefine]);

  const syncActiveFromScroll = useCallback(() => {
    if (!isDefine || spyIds.length === 0) return;

    let current = TOP_SECTION_ID;
    for (const id of spyIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top;
      if (top <= SCROLL_OFFSET_PX) {
        current = id;
      }
    }

    setActiveId((prev) => (prev === current ? prev : current));
  }, [isDefine, spyIds]);

  useEffect(() => {
    if (!isDefine) return;
    syncActiveFromScroll();
    window.addEventListener("scroll", syncActiveFromScroll, { passive: true });
    window.addEventListener("resize", syncActiveFromScroll);
    return () => {
      window.removeEventListener("scroll", syncActiveFromScroll);
      window.removeEventListener("resize", syncActiveFromScroll);
    };
  }, [isDefine, syncActiveFromScroll]);

  useEffect(() => {
    if (!isDefine) return;
    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, "") || TOP_SECTION_ID;
      if (id === TOP_SECTION_ID || sectionIds.includes(id)) setActiveId(id);
      window.requestAnimationFrame(() => syncActiveFromScroll());
    };

    if (window.location.hash) {
      onHashChange();
    }

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [isDefine, sectionIds, syncActiveFromScroll]);

  useEffect(() => {
    const focusHashTarget = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLElement) {
        el.focus({ preventScroll: true });
      }
    };

    window.addEventListener("hashchange", focusHashTarget);
    focusHashTarget();
    return () => window.removeEventListener("hashchange", focusHashTarget);
  }, []);

  const onNavigate = useCallback((itemId: string) => {
    setActiveId(itemId);
    setMobileNavOpen(false);
  }, []);

  const contentTransition = reduceMotion
    ? { duration: 0 }
    : NAV_CONTENT.spring;
  const railCollapsed = !isNarrow && collapsed;

  const headingHref = isDefine ? "#top" : "/";
  const subheading = isDefine ? "Brand Guide" : "Create";
  const subheadingHref = isDefine ? "#top" : "/create";
  const statusById = isDefine ? sectionStatusById : undefined;

  const sideNavContent = (
    <SideNav
      collapsible={
        isNarrow
          ? false
          : {
              isCollapsed: collapsed,
              onCollapsedChange: onCollapsedChange,
              hasButton: false,
            }
      }
      resizable={
        isNarrow
          ? false
          : {
              defaultWidth: navWidth,
              minWidth: 200,
              maxWidth: 360,
              onWidthChange: (width) => {
                // Collapse reports 0 — keep the last expanded width for reopen.
                // Same width on expand restore: leave the collapse spring alone.
                if (width <= 0 || width === navWidth) return;
                setRailTransition({ duration: 0 });
                setNavWidth(width);
              },
            }
      }
      header={
        <VStack gap={2} align="stretch">
          {!isNarrow ? (
            <HStack hAlign="start" vAlign="center">
              <SideNavCollapseButton className="hit-target-sm" />
            </HStack>
          ) : null}
          <AnimatePresence initial={false}>
            {!railCollapsed ? (
              <motion.div
                  key="sidenav-heading"
                  className={
                    isDefine && activeId === TOP_SECTION_ID && !isNarrow
                      ? "brand-guide-sidenav-heading is-current"
                      : "brand-guide-sidenav-heading"
                  }
                  initial={{ opacity: 0, x: -NAV_CONTENT.offsetX }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -NAV_CONTENT.offsetX }}
                  transition={{
                    ...contentTransition,
                    delay: reduceMotion ? 0 : TIMING.heading / 1000,
                  }}
                >
                  <SideNavHeading
                    heading={brandName}
                    headingHref={headingHref}
                    subheading={subheading}
                    subheadingHref={subheadingHref}
                  />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </VStack>
      }
    >
        {groups.map((group, index) => {
          const isOpen = openGroupIds.has(group.id);
          const chapterAgg = isDefine ? chapterById.get(group.id) : undefined;

          return (
            <motion.div
              key={group.id}
              initial={false}
              animate={
                railCollapsed
                  ? { opacity: 0, x: -NAV_CONTENT.offsetX }
                  : { opacity: 1, x: 0 }
              }
              transition={{
                ...contentTransition,
                delay: reduceMotion
                  ? 0
                  : railCollapsed
                    ? 0
                    : TIMING.items / 1000 + index * NAV_CONTENT.stagger,
              }}
              {...(railCollapsed ? { inert: true } : {})}
              style={{
                // Keep layout for SideNav nesting; hide from hit-testing when collapsed.
                pointerEvents: railCollapsed ? "none" : "auto",
              }}
            >
              <SideNavItem
                label={group.label.toUpperCase()}
                href={`#${group.id}`}
                isSelected={activeId === group.id}
                endContent={
                  isDefine ? (
                    <NavStatusEnd
                      status={chapterAgg?.worst}
                      count={
                        quietLeafStatus
                          ? undefined
                          : chapterAgg?.needsWorkCount
                      }
                    />
                  ) : undefined
                }
                collapsible={{
                  isCollapsed: !isOpen,
                  onCollapsedChange: (isCollapsed) => {
                    setOpenGroupIds((prev) => {
                      const next = new Set(prev);
                      if (isCollapsed) next.delete(group.id);
                      else next.add(group.id);
                      return next;
                    });
                  },
                }}
                onClick={() => {
                  onNavigate(group.id);
                  setOpenGroupIds((prev) => {
                    const next = new Set(prev);
                    next.add(group.id);
                    return next;
                  });
                }}
              >
                {group.items.map((item) => {
                  const hasChildren = Boolean(
                    item.children && item.children.length > 0,
                  );
                  const selected = isItemActive(item, activeId);
                  const itemStatus = itemNeedsWorkStatus(item, statusById);

                  return (
                    <SideNavItem
                      key={item.id}
                      label={item.label}
                      href={`#${item.id}`}
                      isSelected={selected}
                      endContent={
                        !isDefine || quietLeafStatus ? undefined : (
                          <NavStatusEnd
                            status={itemStatus.status}
                            count={
                              hasChildren && itemStatus.count > 1
                                ? itemStatus.count
                                : undefined
                            }
                          />
                        )
                      }
                      collapsible={
                        hasChildren
                          ? { defaultIsCollapsed: !selected }
                          : false
                      }
                      onClick={() => onNavigate(item.id)}
                    >
                      {hasChildren
                        ? item.children!.map((child) => (
                            <SideNavItem
                              key={child.id}
                              label={child.label}
                              href={`#${child.id}`}
                              isSelected={child.id === activeId}
                              endContent={
                                !isDefine || quietLeafStatus ? undefined : (
                                  <NavStatusEnd
                                    status={statusById?.[child.id] ?? "ok"}
                                  />
                                )
                              }
                              onClick={() => onNavigate(child.id)}
                            />
                          ))
                        : null}
                    </SideNavItem>
                  );
                })}
              </SideNavItem>
            </motion.div>
          );
        })}
    </SideNav>
  );

  const sideNav = isNarrow ? (
    <div inert={!mobileNavOpen || undefined}>{sideNavContent}</div>
  ) : (
    <motion.div
      className="brand-guide-sidenav-motion"
      initial={false}
      animate={{ width: collapsed ? COLLAPSED_NAV_WIDTH : navWidth }}
      transition={railTransition}
    >
      {sideNavContent}
    </motion.div>
  );

  return (
    <AstryxAppShell
      height="auto"
      variant="elevated"
      contentPadding={0}
      sideNav={sideNav}
      mobileNav={{
        breakpoint: "md",
        isOpen: mobileNavOpen,
        onOpenChange: setMobileNavOpen,
      }}
    >
      <Section
        id="main"
        variant="transparent"
        padding={0}
        maxWidth="none"
        width="100%"
      >
        {children}
      </Section>
    </AstryxAppShell>
  );
}
