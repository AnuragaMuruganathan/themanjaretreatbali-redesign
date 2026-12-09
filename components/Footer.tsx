import Link from "next/link";
import NavLink from "./NavLink";
import FooterHeight from "./FooterHeight";
import Icon from "./Icon";
import { imgSrc } from "./Img";
import { nav, rooms, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="site-footer" className="on-dark-focus bg-green-deep text-cream">
      <FooterHeight />
      <div className="wrap grid gap-x-10 gap-y-5 pt-7 pb-4 md:grid-cols-[auto_1fr_1fr_auto] md:items-start">
        <Link href="/" className="flex items-center gap-4" aria-label={`${site.name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc("logo-white")} alt="" width={84} height={77} className="h-[84px] w-auto" loading="lazy" />
          <span translate="no" className="max-w-[15ch] text-[19px] leading-snug">{site.name}</span>
        </Link>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-1.5 sm:grid-cols-[auto_auto_auto]">
          <ul className="grid content-start gap-1.5">
            {nav.slice(0, 4).map((n) => (
              <li key={n.href}><NavLink href={n.href} className="footer-link">{n.label}</NavLink></li>
            ))}
          </ul>
          <ul className="grid content-start gap-1.5">
            {nav.slice(4).map((n) => (
              <li key={n.href}><NavLink href={n.href} className="footer-link">{n.label}</NavLink></li>
            ))}
          </ul>
          <ul className="col-span-2 grid content-start gap-1.5 sm:col-span-1">
            {rooms.map((r) => (
              <li key={r.slug}><Link href={`/rooms/${r.slug}`} className="footer-link whitespace-nowrap">{r.short}</Link></li>
            ))}
          </ul>
        </nav>

        <address className="grid gap-1.5 not-italic">
          <a href={site.mapLink} target="_blank" rel="noopener" className="footer-link flex gap-2">
            <Icon name="pin" size={18} className="mt-1 shrink-0" />
            {site.address}
          </a>
          <a href={`tel:${site.phones[0].replace(/[^+\d]/g, "")}`} className="footer-link flex items-center gap-2">
            <Icon name="phone" size={18} className="shrink-0" /> {site.phones[0]}
          </a>
          <a href={`mailto:${site.emails[0]}`} className="footer-link flex items-center gap-2 break-all">
            <Icon name="mail" size={18} className="shrink-0" /> {site.emails[0]}
          </a>
        </address>

        <div className="flex flex-wrap gap-2 md:flex-col">
          <a href={site.booking.direct} target="_blank" rel="noopener" className="btn btn-cream">
            Book your stay
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-line on-dark">
            <Icon name="whatsapp" size={18} /> WhatsApp
          </a>
        </div>
      </div>
      <div className="wrap border-t border-cream/15 py-3 text-[14px] text-cream/75">
        © {2026} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
