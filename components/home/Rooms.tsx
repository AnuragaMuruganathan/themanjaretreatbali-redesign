"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Img from "../Img";
import Icon from "../Icon";
import { Reveal } from "../Motion";
import { rooms } from "@/lib/site";

export default function Rooms() {
  const [active, setActive] = useState(0);
  const room = rooms[active];

  // ARIA tabs keyboard model: arrows / Home / End move and select
  const onTabKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = active;
    if (e.key in keys) next = (active + keys[e.key] + rooms.length) % rooms.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = rooms.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`tab-${rooms[next].slug}`)?.focus();
  };

  return (
    <section id="rooms" aria-labelledby="rooms-title" className="frame bg-ivory">
      <div className="grid h-full lg:grid-rows-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="grid h-[62svh] grid-rows-[minmax(0,1fr)_minmax(0,0.3fr)] gap-[var(--gap)] lg:h-full">
          <div className="relative overflow-hidden bg-green-deep">
            <AnimatePresence initial={false}>
              <motion.div
                key={room.slug}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Img name={room.images[0]} alt={`${room.name} interior`} sizes="(min-width:1024px) 70vw, 150vw" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="grid grid-cols-3 gap-[var(--gap)]">
            {room.images.slice(1, 4).map((img, k) => (
              <div key={`${room.slug}-${img}`} className="relative overflow-hidden bg-green-deep">
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 + k * 0.08 }}
                >
                  <Img name={img} alt={`${room.name} detail`} sizes="(min-width:1024px) 25vw, 50vw" />
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap flex flex-col justify-center py-[var(--section-y)] lg:pl-12">
          <Reveal>
            <h2 id="rooms-title" className="h-section text-green">Rooms & villas</h2>
          </Reveal>

          <div role="tablist" aria-label="Choose a room" onKeyDown={onTabKey} className="mt-5 grid border-t border-green/15">
            {rooms.map((r, k) => (
              <button
                key={r.slug}
                role="tab"
                id={`tab-${r.slug}`}
                aria-selected={k === active}
                tabIndex={k === active ? 0 : -1}
                aria-controls="room-panel"
                onClick={() => setActive(k)}
                className={`group flex min-h-14 items-center justify-between gap-4 border-b border-green/15 text-left text-[clamp(1.1rem,1.4vw,1.35rem)] transition-colors ${
                  k === active ? "text-green" : "text-muted hover:text-green"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={`h-2 w-2 rounded-full bg-green transition-transform ${k === active ? "scale-100" : "scale-0"}`} />
                  {r.name}
                </span>
                <span className="text-[15px] text-muted">{r.units}</span>
              </button>
            ))}
          </div>

          <div id="room-panel" role="tabpanel" aria-labelledby={`tab-${room.slug}`} className="relative mt-5 min-h-[12.5rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={room.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
              >
                <p className="max-w-[42ch] text-[17px] text-muted">{room.homeText}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {room.highlights.map((h) => (
                    <li key={h} className="rounded-full border border-green/20 bg-cream/60 px-3.5 py-1.5 text-[15px] text-green">
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/rooms/${room.slug}`} className="btn btn-green">
                    View details <Icon name="arrow" size={18} />
                  </Link>
                  <a href={room.book} target="_blank" rel="noopener" className="btn btn-line on-light text-green">
                    Book now
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
