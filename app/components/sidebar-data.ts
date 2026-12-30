import type { SidebarGroup } from "./sidebar";
import { NAV_SECTIONS } from "../lib/nav";

// The mobile drawer shows one collapsible group per top-level section;
// the single source of truth is app/lib/nav.ts.
export const SIDEBAR_GROUPS: SidebarGroup[] = NAV_SECTIONS.map((section) => ({
  label: section.label,
  links: section.groups.flatMap((g) => g.links),
}));
