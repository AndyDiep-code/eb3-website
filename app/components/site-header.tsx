"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV_SECTIONS, sectionForPath } from "../lib/nav";

/** Desktop top navigation: 5 sections, each opening a panel of grouped links. */
export function SiteHeader({ onSearchOpen }: { onSearchOpen: () => void }) {
  const pathname = usePathname();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const activeKey = sectionForPath(pathname)?.key;

  // Close on route change, Escape, or click outside.
  useEffect(() => setOpenKey(null), [pathname]);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenKey(null);
    }
    function onClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpenKey(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const openSection = NAV_SECTIONS.find((s) => s.key === openKey);

  return (
    <header ref={rootRef} className="relative z-40 hidden border-b border-border bg-bg md:block">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-6 px-8">
        <a href="/" className="flex items-center gap-2.5 text-text no-underline">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">E3</span>
          <span className="text-lg font-bold">EB3VIET</span>
        </a>
        <nav aria-label="Điều hướng chính" className="flex flex-1 items-center gap-1">
          {NAV_SECTIONS.map((section) => {
            const isOpen = openKey === section.key;
            const isActive = activeKey === section.key;
            return (
              <button
                key={section.key}
                type="button"
                aria-expanded={isOpen}
                aria-controls="site-nav-panel"
                onClick={() => setOpenKey(isOpen ? null : section.key)}
                className={`min-h-[44px] rounded-md px-3 text-[0.95rem] font-semibold transition-colors hover:bg-bg-alt ${
                  isActive ? "border-b-[3px] border-primary text-text" : "border-b-[3px] border-transparent text-text-muted"
                }`}
              >
                {section.label}
                <span aria-hidden="true" className="ml-1 text-[0.6rem]">{isOpen ? "▲" : "▼"}</span>
              </button>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={onSearchOpen}
          className="flex min-h-[44px] min-w-[200px] items-center gap-2 rounded-lg border border-border px-3 text-sm text-text-muted hover:bg-bg-alt"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <span>Tìm kiếm</span>
          <kbd className="ml-auto rounded border border-border px-1.5 text-xs">Ctrl K</kbd>
        </button>
      </div>

      {openSection ? (
        <div id="site-nav-panel" className="absolute left-0 right-0 top-full border-b border-border bg-bg shadow-lg">
          <div className="mx-auto w-full max-w-7xl px-8 py-5">
            <p className="text-sm text-text-muted">{openSection.description}</p>
            <div className="mt-3 grid gap-x-8 gap-y-4" style={{ gridTemplateColumns: `repeat(${Math.min(openSection.groups.length, 3)}, minmax(0, 1fr))` }}>
              {openSection.groups.map((group) => (
                <div key={group.label}>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">{group.label}</h2>
                  <ul className="mt-1.5 grid grid-cols-1 gap-0.5">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          aria-current={pathname === link.href ? "page" : undefined}
                          className={`block rounded-md px-2 py-1.5 text-sm hover:bg-bg-alt ${
                            pathname === link.href ? "bg-primary/10 font-semibold text-text" : "text-text"
                          }`}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
