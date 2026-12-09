"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Img from "../Img";
import Icon from "../Icon";
import { Reveal, ScrollImage } from "../Motion";
import { reviews } from "@/lib/site";

// rotating window of four reviews, moving two at a time
const pages = [0, 2, 4].map((s) => [0, 1, 2, 3].map((k) => reviews[(s + k) % reviews.length]));
const Stars = ({ size = 16, className = "text-green" }: { size?: number; className?: string }) => (
  <span className={`flex gap-0.5 ${className}`} aria-label="5 out of 5 stars" role="img">
    {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={size} />)}
  </span>
);

export default function Reviews() {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setPage((p) => (p + 1) % pages.length), 7000);
    return () => clearInterval(t);
  }, [reduce, paused]);

  const go = (d: number) => setPage((p) => (p + d + pages.length) % pages.length);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="frame bg-ivory">
      <div className="grid h-full lg:grid-rows-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="relative h-[52svh] lg:h-full">
          <ScrollImage className="h-full" reveal="up">
            <Img name="villa2-9" alt="Canopy bed with white curtains and Balinese cushions" sizes="(min-width:1024px) 50vw, 100vw" position="50% 40%" />
          </ScrollImage>
          <Reveal delay={0.15} className="absolute bottom-[var(--section-y)] left-[var(--gutter)] right-[var(--gutter)] lg:right-auto">
            <div className="glass rounded-3xl p-6 text-cream">
              <p className="text-[clamp(1.6rem,2.2vw,2.2rem)] font-light leading-none">Excellent</p>
              <div className="mt-3 flex items-center gap-3">
                <Stars size={20} className="text-cream" />
                <span className="text-[16px] text-cream/90">Rated on Google</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div
          className="wrap flex flex-col py-[var(--section-y)] lg:pl-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal>
              <h2 id="reviews-title" className="h-section max-w-[14ch] text-green">What our guests say</h2>
            </Reveal>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Previous reviews" className="grid h-12 w-12 place-items-center rounded-full border border-green/25 text-green transition hover:bg-green hover:text-cream">
                <Icon name="arrow-left" size={20} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next reviews" className="grid h-12 w-12 place-items-center rounded-full border border-green/25 text-green transition hover:bg-green hover:text-cream">
                <Icon name="arrow" size={20} />
              </button>
            </div>
          </div>

          <div className="relative mt-5 min-h-0 flex-1" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.ul
                key={page}
                className="grid h-full gap-[var(--gap)] md:grid-cols-2 md:grid-rows-2"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {pages[page].map((r, k) => (
                  <li key={r.name} className={`flex flex-col justify-between rounded-3xl bg-cream/70 p-[clamp(18px,1.8vw,28px)] ${k > 1 ? "max-md:hidden" : ""}`}>
                    <div>
                      <Stars />
                      <blockquote className="mt-3 text-[clamp(16px,1.45vw,21px)] font-light leading-relaxed text-ink">“{r.text}”</blockquote>
                    </div>
                    <p className="mt-4 flex items-center gap-3 text-[16px] text-green">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-green text-[16px] text-cream" aria-hidden>
                        {r.name.charAt(0)}
                      </span>
                      {r.name}
                    </p>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
