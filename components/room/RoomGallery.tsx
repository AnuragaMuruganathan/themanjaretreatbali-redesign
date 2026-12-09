"use client";

import { useState } from "react";
import Img from "../Img";
import Icon from "../Icon";
import Lightbox from "../Lightbox";
import { ScrollImage } from "../Motion";

export default function RoomGallery({ name, images }: { name: string; images: string[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const list = images.map((n) => ({ name: n, alt: `${name} photo` }));
  const tiles = images.slice(0, 5);

  return (
    <div className="relative h-[64svh] lg:h-full">
      <div className="grid h-full grid-cols-3 grid-rows-3 gap-[var(--gap)]">
        {tiles.map((img, i) => (
          <button
            key={img}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`View ${name} photo ${i + 1} of ${images.length}`}
            className={`group relative overflow-hidden bg-green-deep ${
              i === 0 ? "col-span-2 row-span-2" : i === 1 ? "row-span-2" : ""
            } ${i === 4 ? "col-span-1" : ""} ${i === 2 ? "col-span-1" : ""}`}
          >
            <ScrollImage className="absolute inset-0" reveal={i === 0 ? "up" : "none"} strength={i === 0 ? 8 : 4}>
              <Img
                name={img}
                alt=""
                priority={i === 0}
                sizes={i === 0 ? "(min-width:1024px) 70vw, 150vw" : i === 1 ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 45vw, 75vw"}
                className="img-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
            </ScrollImage>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setOpen(0)}
        className="btn btn-cream absolute bottom-4 right-4 shadow-lg"
      >
        View all photos <Icon name="arrow" size={18} />
      </button>
      <Lightbox images={list} index={open} onChange={setOpen} />
    </div>
  );
}
