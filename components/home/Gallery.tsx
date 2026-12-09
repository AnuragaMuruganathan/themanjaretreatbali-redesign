"use client";

import { useState } from "react";
import Img, { imgRatio } from "../Img";
import Lightbox from "../Lightbox";
import { Reveal } from "../Motion";
import { galleryAlt, galleryRows } from "@/lib/site";

const alt = (n: string) => galleryAlt[n] ?? "The Manja Retreat";
const all = galleryRows.flat().map((name) => ({ name, alt: alt(name) }));

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="frame on-dark-focus flex flex-col bg-green text-cream">
      <div className="wrap flex flex-wrap items-end justify-between gap-3 py-[clamp(20px,2.6vw,36px)]">
        <Reveal>
          <h2 id="gallery-title" className="h-section">Moments at Manja</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[40ch] text-[17px] font-light text-cream/85">Gardens, pools and quiet corners. Tap any photo to view it larger.</p>
        </Reveal>
      </div>

      <div className="grid min-h-0 flex-1 grid-rows-2 gap-[var(--gap)] pb-[var(--gap)] max-lg:h-[70svh]">
        {galleryRows.map((row, r) => (
          <div key={r} className="marquee-row min-h-0 overflow-hidden">
            <ul className={`marquee h-full ${r % 2 ? "rev" : ""}`}>
              {[...row, ...row].map((name, k) => {
                const idx = r * galleryRows[0].length + (k % row.length);
                const dup = k >= row.length;
                return (
                  <li key={`${name}-${k}`} className="h-full pr-[var(--gap)]" aria-hidden={dup || undefined}>
                    <button
                      type="button"
                      tabIndex={dup ? -1 : 0}
                      onClick={() => setOpen(idx)}
                      aria-label={`View larger: ${alt(name)}`}
                      className="group block h-full overflow-hidden"
                      style={{ aspectRatio: imgRatio(name) }}
                    >
                      <Img name={name} alt="" sizes={`calc(${imgRatio(name).toFixed(2)} * 42vh)`} className="img-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <Lightbox images={all} index={open} onChange={setOpen} />
    </section>
  );
}
