"use client";

import { useEffect, useRef, useState } from "react";
import Lotus from "./Lotus";
import { NAV_LINKS, SHOP, WA_MESSAGES, waLink } from "@/lib/site";
import { getLenis, scrollToHash } from "@/lib/lenis";

/** "#x" or "/#x" links scroll smoothly when we're already on the home page; otherwise the browser navigates. */
export const goTo = (e: React.MouseEvent<HTMLAnchorElement>) => {
  const href = e.currentTarget.getAttribute("href") ?? "";
  const hash = href.startsWith("#") ? href : href.startsWith("/#") ? href.slice(1) : "";
  if (hash && location.pathname === "/") {
    e.preventDefault();
    scrollToHash(hash);
  }
};

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  // once the page scrolls, the bar gets a backing so content never runs under the links
  useEffect(() => {
    const on = () => setSolid(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  const mounted = useRef(false);

  // lock scrolling while the menu is open; Esc closes it
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const lenis = getLenis();
    document.documentElement.classList.toggle("menu-open", open);
    if (open) {
      lenis?.stop();
      first.current?.focus();
    } else {
      lenis?.start();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const goAndClose = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href") ?? "";
    const hash = href.startsWith("/#") ? href.slice(1) : href.startsWith("#") ? href : "";
    if (!hash || location.pathname !== "/") return; // let the browser navigate
    e.preventDefault();
    setOpen(false);
    // wait for the scroll lock to lift before travelling
    requestAnimationFrame(() => scrollToHash(hash));
  };

  return (
    <>
      <header className="nav" data-solid={solid}>
        <a href="/#top" onClick={goTo} className="wordmark" aria-label={`${SHOP.full}, back to top`}>
          <Lotus className="wordmark__lotus" />
          <span>{SHOP.name}</span>
        </a>
        <nav className="nav__links" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={goTo}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="/#visit" onClick={goTo} className="nav__book">
          Book a visit
        </a>
        <button
          ref={toggle}
          className="nav__menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav__menu-lines" aria-hidden />
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <div id="mobile-menu" className="menu" data-open={open} aria-hidden={!open} inert={!open}>
        <nav className="menu__links" aria-label="Menu">
          {NAV_LINKS.map((l, i) => (
            <a key={l.href} href={l.href} onClick={goAndClose} ref={i === 0 ? first : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href="/#visit" onClick={goAndClose} className="btn btn--zari">
            Book a showroom visit
          </a>
          <a href={waLink(WA_MESSAGES.general)} target="_blank" rel="noreferrer" className="btn-text">
            Message us on WhatsApp
          </a>
          <p className="menu__ml" lang="ml">
            {SHOP.malayalam}
          </p>
        </div>
        <span className="zari menu__zari" />
      </div>
    </>
  );
}
