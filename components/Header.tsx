"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import Icon from "./Icon";
import { imgSrc } from "./Img";
import { nav, rooms, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1180px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] border-b border-green/10 bg-ivory">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <Link href="/" onClick={close} className="flex shrink-0 items-center gap-3" aria-label={`${site.name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc("logo-green")} alt="" width={58} height={58} className="h-[58px] w-auto" />
          <span translate="no" className="text-[19px] leading-tight font-normal text-green">
            The Manja Retreat
            <span className="block text-[15px] text-green-soft">Lovina Bali</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[clamp(14px,1.8vw,30px)] min-[1180px]:flex">
          {nav.map((item) =>
            item.label === "Rooms" ? (
              <div key={item.href} className="group relative">
                <NavLink href={item.href} className="nav-link inline-flex items-center gap-1">
                  Rooms <Icon name="chevron" size={16} className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </NavLink>
                <div className="invisible absolute left-1/2 top-full z-10 w-72 -translate-x-1/2 pt-[22px] opacity-0 transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="rounded-2xl border border-green/10 bg-ivory p-2 shadow-[0_18px_40px_-20px_rgba(11,64,21,.45)]">
                    {rooms.map((r) => (
                      <li key={r.slug}>
                        <Link href={`/rooms/${r.slug}`} className="flex items-center justify-between rounded-xl px-4 py-3 text-[var(--nav-size)] text-green transition hover:bg-cream">
                          {r.short}
                          <Icon name="arrow" size={16} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <NavLink key={item.href} href={item.href} className="nav-link">
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <a href={site.booking.direct} target="_blank" rel="noopener" className="btn btn-green hidden sm:inline-flex">
            Book your stay
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-12 w-12 place-items-center rounded-full border border-green/20 text-green min-[1180px]:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-[1.5px] w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto overscroll-contain bg-ivory min-[1180px]:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-4">
            {nav.map((item) => (
              <NavLink key={item.href} href={item.href} onNavigate={close} className="border-b border-green/10 py-4 text-2xl font-light text-green">
                {item.label}
              </NavLink>
            ))}
            <div className="flex flex-col py-3">
              {rooms.map((r) => (
                <Link key={r.slug} href={`/rooms/${r.slug}`} onClick={close} className="flex items-center justify-between py-3 text-[var(--nav-size)] text-green-soft">
                  {r.name} <Icon name="arrow" size={18} />
                </Link>
              ))}
            </div>
            <a href={site.booking.direct} target="_blank" rel="noopener" className="btn btn-green mt-2">
              Book your stay
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
