"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navItems = [
  { href: "/", label: "Code" },
  { href: "/repositories", label: "Repositories" },
  { href: "/issues", label: "Issues", count: 2 },
  { href: "/pull-requests", label: "Pull requests", count: 3 },
  { href: "/profile", label: "Profile" }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-top">
          <button className="icon-button" type="button" aria-label="Open navigation">
            <span />
          </button>
          <Link className="brand" href="/">
            Git Mini
          </Link>
          <div className="repo-path" aria-label="Repository path">
            <span>portfolio</span>
            <strong>git-mini</strong>
          </div>
          <label className="header-search">
            <span className="sr-only">Search</span>
            <input placeholder="Type / to search" />
          </label>
          <div className="header-actions" aria-label="Repository actions">
            <button type="button">Watch</button>
            <button type="button">Fork</button>
            <button type="button">Star</button>
          </div>
        </div>
        <nav aria-label="Primary navigation" className="repo-tabs">
          {navItems.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link key={item.href} className={isActive ? "active" : undefined} href={item.href} aria-current={isActive ? "page" : undefined}>
                {item.label}
                {"count" in item ? <span className="tab-count">{item.count}</span> : null}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="app-main">{children}</main>
    </div>
  );
}
