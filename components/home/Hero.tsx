"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Img from "../Img";
import Icon from "../Icon";
import NavLink from "../NavLink";
import { site } from "@/lib/site";

const slides = [
  { name: "hero-bar", alt: "Thatched pool bar and semi-infinity pool below the North Bali hills", pos: "50% 60%" },
  { name: "pool", alt: "Semi-infinity pool lined by gardens at The Manja Retreat", pos: "50% 55%" },
  { name: "hero-villa-pool", alt: "Private pool villa with gazebo among tropical palms", pos: "50% 60%" },
  { name: "hero-door", alt: "Carved Balinese door guarded by stone statues", pos: "50% 45%" },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (reduce || hold || hidden) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [reduce, hold, hidden]);

  const s = slides[i];
  const line = (d: number) => ({
    initial: reduce ? false : { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="home"
      aria-label="Welcome"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
      className="frame bg-green-deep text-cream max-lg:h-[calc(100svh-var(--header-h))] max-lg:min-h-[560px]">
      <AnimatePresence initial={false}>
        <motion.div
          key={s.name}
          className="absolute inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          <motion.div
            className="h-full w-full"
            initial={{ scale: reduce ? 1 : 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: "linear" }}
          >
            <Img name={s.name} alt={s.alt} priority={i === 0} sizes="(orientation: portrait) 150vh, 100vw" position={s.pos} />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* readability gradient only behind the text, bottom-left */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,45,14,.78)_0%,rgba(7,45,14,.25)_42%,transparent_65%),linear-gradient(to_right,rgba(7,45,14,.45),transparent_55%)]" />

      <div className="wrap relative z-10 flex h-full flex-col justify-end gap-6 pb-[var(--section-y)] lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[46rem]">
          <h1 className="h-display">
            <span className="block overflow-hidden pb-[0.08em]"><motion.span className="block" {...line(0.1)}>The Manja Retreat</motion.span></span>{" "}
            <span className="block overflow-hidden pb-[0.08em]"><motion.span className="block" {...line(0.22)}>Lovina Bali</motion.span></span>
          </h1>
          <motion.p
            className="mt-3 text-[clamp(1.1rem,1.5vw,1.4rem)] font-light text-cream/90"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {site.tagline}
          </motion.p>
          <motion.div
            className="mt-6 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
          >
            <a href={site.booking.direct} target="_blank" rel="noopener" className="btn btn-cream">
              Book your stay <Icon name="arrow" size={18} />
            </a>
            <NavLink href="/#rooms" className="btn btn-line on-dark">
              Explore rooms
            </NavLink>
          </motion.div>
        </div>

        <motion.div
          className="glass hidden w-[300px] shrink-0 rounded-3xl p-5 md:block"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-[19px]">Reserve your stay</p>
          <ul className="mt-3 grid gap-1">
            {[
              ["Book direct", site.booking.direct],
              ["Booking.com", site.booking.bookingCom],
              ["GuestPro", site.booking.guestpro],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener" className="group flex min-h-11 items-center justify-between border-b border-cream/20 text-[17px] text-cream/90 transition hover:text-cream">
                  {label}
                  <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
