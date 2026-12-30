"use client";

import { usePathname } from "next/navigation";
import { sectionForPath } from "../lib/nav";

type IconName = "home" | "route" | "chart" | "tool";

function Icon({ name }: { name: IconName }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true } as const;
  switch (name) {
    case "home":
      return <svg {...common}><path d="M3 11l9-8 9 8v10H3z" /></svg>;
    case "route":
      return <svg {...common}><path d="M5 4v16M5 6h12l-2 4 2 4H5" /></svg>;
    case "chart":
      return <svg {...common}><path d="M3 20h18M6 16V9M11 16V5M16 16v-5" /></svg>;
    case "tool":
      return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 13h3" /></svg>;
  }
}

// Each tab maps to a navigation section (app/lib/nav.ts); "Hôm nay" is the home page.
const TABS: { label: string; href: string; icon: IconName; section?: string }[] = [
  { label: "Hôm nay", href: "/", icon: "home" },
  { label: "Lộ trình", href: "/lo-trinh", icon: "route", section: "lo-trinh" },
  { label: "Theo dõi", href: "/visa-bulletin", icon: "chart", section: "theo-doi" },
  { label: "Công cụ", href: "/timeline-estimator", icon: "tool", section: "cong-cu" },
];

export function MobileBottomNav({ onMenuOpen }: { onMenuOpen: () => void }) {
  const pathname = usePathname();
  const sectionKey = sectionForPath(pathname)?.key;
  const isTabActive = (t: (typeof TABS)[number]) => (t.section ? sectionKey === t.section : pathname === "/");
  const anyTabActive = TABS.some(isTabActive);

  const base = "flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors";
  return (
    <nav
      aria-label="Điều hướng nhanh"
      className="touch-manipulation fixed bottom-0 left-0 right-0 z-[45] flex border-t border-border bg-bg md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {TABS.map((tab) => (
        <a
          key={tab.href}
          href={tab.href}
          aria-current={isTabActive(tab) ? "page" : undefined}
          className={`${base} ${isTabActive(tab) ? "text-primary" : "text-text-muted hover:text-text"}`}
        >
          <Icon name={tab.icon} />
          <span>{tab.label}</span>
        </a>
      ))}
      <button
        type="button"
        onClick={onMenuOpen}
        aria-label="Mở menu"
        className={`${base} touch-manipulation ${!anyTabActive ? "text-primary" : "text-text-muted hover:text-text"}`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        <span>Menu</span>
      </button>
    </nav>
  );
}
