"use client";

import { useEffect } from "react";
import Link from "next/link";

/** Scrolls to "/#id" targets on the home page (landing under the sticky header); normal navigation elsewhere. */
export function scrollToHash(href: string, onBefore?: () => void) {
  if (!href.startsWith("/#") || window.location.pathname !== "/") return false;
  const el = document.getElementById(href.slice(2));
  if (!el) return false;
  onBefore?.();
  requestAnimationFrame(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", href.slice(1));
  });
  return true;
}

type Props = Omit<React.ComponentProps<typeof Link>, "href"> & { href: string; onNavigate?: () => void };

export default function NavLink({ href, onNavigate, onClick, ...rest }: Props) {
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (scrollToHash(href, onNavigate)) e.preventDefault();
        else onNavigate?.();
      }}
      {...rest}
    />
  );
}

/** Lands on the "#section" from the URL when the home page is opened from another page. */
export function HashScroll() {
  useEffect(() => {
    const land = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id && document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const t = window.setTimeout(land, 60);
    window.addEventListener("hashchange", land);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", land);
    };
  }, []);
  return null;
}
