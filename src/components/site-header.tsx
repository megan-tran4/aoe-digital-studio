import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const homeLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Events", "/events"],
  ["Recruitment", "/recruitment"],
  ["Actives", "/actives"],
  ["Contact", "/contact"],
] as const;

const pageLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Recruitment", "/recruitment"],
  ["Actives", "/actives"],
  ["Events", "/events"],
  ["Contact", "/contact"],
  ["Fundraising Leaderboard", "/fundraising-leaderboard"],
  ["Lineage", "/recruitment/family-trees"],
] as const;

export function SiteHeader({ home = false, tone = "rose", compact = false }: { home?: boolean; tone?: "rose" | "teal" | "orange" | "blue"; compact?: boolean }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const links = home ? homeLinks : pageLinks;

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`site-header ${home ? "site-header--home" : `site-header--page site-header--${tone}`} ${compact ? "site-header--compact" : ""} ${open ? "is-open" : ""}`}>
      <nav aria-label="Main navigation" className="site-nav">
        <button className="nav-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
        <div className="site-nav__links">
          {links.map(([label, to], index) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={home ? `home-nav-link home-nav-link--${index % 3}` : "page-nav-link"}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
