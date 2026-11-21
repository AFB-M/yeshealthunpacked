import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Menu, X, MessageCircle, Leaf, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { strategyUrl } from "@/data/strategy";
const nav = [
  { to: "/" as const, label: "Home" },
  { to: "/explore" as const, label: "Explore the strategy" },
  { to: "/pathway" as const, label: "My Pathway" },
  { to: "/opportunities" as const, label: "Take Action" },
];
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-symbol">
        <Leaf strokeWidth={1.5} />
      </span>
      <span>
        YES!Health<span className="brand-sub">UNPACKED</span>
      </span>
    </span>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" aria-label="YES!Health Unpacked home">
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={
                pathname === n.to || (n.to === "/explore" && pathname.startsWith("/explore/"))
                  ? "active"
                  : ""
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="nav-ask">
            <Link to="/ask" search={{ context: undefined }}>
              <MessageCircle />
              Ask AI <ArrowUpRight />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
              {n.label}
              <ArrowUpRight className="size-4" />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/">
              <Brand />
            </Link>
            <p>
              Making Africa’s youth health strategy
              <br />
              more accessible. One connection at a time.
            </p>
          </div>
          <div className="footer-links">
            {nav.map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
            <Link to="/about">About the platform</Link>
            <a href={strategyUrl} target="_blank" rel="noreferrer">
              Official strategy <ExternalLink className="size-3" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 YES!Health Unpacked</span>
          <p>An independent exploratory platform. Not an official Africa CDC website or service.</p>
          <span>Made for Africa’s next generation.</span>
        </div>
      </div>
    </footer>
  );
}
export function FloatingGuide() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/ask") return null;
  const id = pathname.match(/objective-(\d)/)?.[1];
  const context = id ? `I'm exploring Objective ${id}.` : undefined;
  return (
    <Button asChild className="floating-guide">
      <Link to="/ask" search={{ context }}>
        <MessageCircle />
        Ask the Guide
      </Link>
    </Button>
  );
}
