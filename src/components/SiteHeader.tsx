"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import MobileNav from "@/components/MobileNav";
import { SITE } from "@/lib/site";

const NAV_LINKS = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#recommendations", label: "Recommendations" },
  { href: "/#skills", label: "Skills" },
  { href: "/#writing", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  const isHome = usePathname() === "/";
  const headerRef = useRef<HTMLElement>(null);
  const [namePassed, setNamePassed] = useState(false);
  const [cvPassed, setCvPassed] = useState(false);

  useLayoutEffect(() => {
    if (!isHome) return;

    const header = headerRef.current;
    const hero = document.getElementById("hero");
    const name = document.getElementById("hero-name");
    const cv = document.getElementById("hero-cv");
    if (!header || !hero || !name || !cv) return;

    const updateVisibility = () => {
      const headerBottom = header.getBoundingClientRect().bottom;
      setNamePassed(name.getBoundingClientRect().bottom <= headerBottom);
      setCvPassed(cv.getBoundingClientRect().bottom <= headerBottom);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    const observer = new ResizeObserver(updateVisibility);
    observer.observe(header);
    observer.observe(hero);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      observer.disconnect();
    };
  }, [isHome]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/85 backdrop-blur"
    >
      <div className="mx-auto max-w-5xl px-5 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className={`font-semibold tracking-tight hover:text-accent motion-safe:transition-[color,opacity] ${
            isHome && !namePassed ? "invisible opacity-0" : ""
          }`}
        >
          <span className="hidden sm:inline">Antonio Rodríguez‑Ynyesto</span>
          <span className="sm:hidden">Ynyesto</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE.cvDownloadPath}
            className={`hidden sm:inline-flex shrink-0 items-center h-9 px-4 rounded-md border border-accent/40 text-accent text-sm font-medium hover:bg-accent/10 motion-safe:transition-[background-color,opacity] ${
              isHome && !cvPassed ? "invisible opacity-0" : ""
            }`}
          >
            Download CV
          </a>
          <MobileNav links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
