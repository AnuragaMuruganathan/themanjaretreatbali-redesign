import Img from "../Img";
import { Reveal, ScrollImage } from "../Motion";

const items = [
  {
    img: "pool",
    alt: "Semi-infinity pool surrounded by lush greenery",
    title: "Semi-infinity pool",
    text: "Right in front of your room, surrounded by lush greenery. Swim, or simply bask in the warm Bali sun.",
    facts: ["11 × 4 m", "Depth 1.2 – 2 m"],
    reveal: "right" as const,
    pos: "40% 55%",
  },
  {
    img: "restaurant",
    alt: "Hilltop restaurant overlooking green rice terraces",
    title: "Hilltop restaurant & bar",
    text: "Healthy and international dishes with a Balinese touch, and a view over green rice terraces.",
    facts: ["12 guests", "Romantic dinner setup"],
    reveal: "left" as const,
    pos: "60% 50%",
  },
];

export default function Facilities() {
  return (
    <section id="facilities" aria-labelledby="facilities-title" className="frame on-dark-focus bg-green-deep text-cream">
      <h2 id="facilities-title" className="sr-only">Facilities</h2>
      <div className="grid h-full lg:grid-rows-1 gap-[var(--gap)] md:grid-cols-2">
        {items.map((it, i) => (
          <article key={it.title} className="group relative h-[62svh] overflow-hidden md:h-auto">
            <ScrollImage className="h-full" reveal={it.reveal} strength={10}>
              <Img name={it.img} alt={it.alt} sizes="(orientation: portrait) 100vh, 100vw" position={it.pos} className="img-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
            </ScrollImage>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-green-deep/70 to-transparent" />
            <Reveal delay={0.1 + i * 0.1} className="absolute inset-x-[var(--gutter)] bottom-[var(--section-y)] md:right-auto md:max-w-[29rem]">
              <div className="glass rounded-3xl p-6">
                <h3 className="h-section text-[clamp(1.7rem,2.4vw,2.4rem)]">{it.title}</h3>
                <p className="mt-2 text-[16px] font-light text-cream/90">{it.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {it.facts.map((f) => (
                    <li key={f} className="rounded-full bg-cream px-3.5 py-1.5 text-[15px] text-green">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
