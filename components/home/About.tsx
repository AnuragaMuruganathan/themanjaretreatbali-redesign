import Img from "../Img";
import Icon from "../Icon";
import NavLink from "../NavLink";
import { Reveal, ScrollImage } from "../Motion";
import { site } from "@/lib/site";

const points = [
  { icon: "leaf", text: "Spiritual wellness rooted in Balinese culture" },
  { icon: "user", text: "Personal care from our semi-butler team" },
  { icon: "pool", text: "Semi-infinity pool and rice terrace views" },
  { icon: "bed", text: "Three Deluxe Suites and two private pool villas" },
] as const;

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="frame on-dark-focus bg-green text-cream">
      <div className="grid h-full lg:grid-rows-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="wrap flex flex-col justify-center py-[var(--section-y)] lg:pr-12">
          <Reveal>
            <h2 id="about-title" className="h-section max-w-[16ch]">A hidden retreat between two hills in North Bali</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 max-w-[44ch] text-[18px] font-light text-cream/85">
              A wellness retreat where serenity meets Balinese heritage. Reconnect with nature, rejuvenate, and rediscover yourself.
            </p>
          </Reveal>
          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal as="li" key={p.text} delay={0.12 + i * 0.06} className="flex items-start gap-3 border-t border-cream/20 pt-3 text-[16px] text-cream/90">
                <Icon name={p.icon} size={22} className="mt-0.5 shrink-0 text-cream" />
                {p.text}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <NavLink href="/#rooms" className="btn btn-cream">
              Explore rooms <Icon name="arrow" size={18} />
            </NavLink>
            <p className="text-[15px] text-cream/75">Owned and founded by {site.founder}</p>
          </Reveal>
        </div>

        <div className="grid h-[70svh] grid-cols-2 grid-rows-2 gap-[var(--gap)] lg:h-full">
          <ScrollImage className="row-span-2" reveal="up">
            <Img name="garden-stairs" alt="Garden stairway lined with red and green tropical plants" sizes="(min-width:1024px) 40vw, 100vw" position="50% 60%" />
          </ScrollImage>
          <ScrollImage reveal="left" strength={6}>
            <Img name="amenity-tray" alt="Signature handmade guest amenities with the Manja logo" sizes="(min-width:1024px) 40vw, 130vw" />
          </ScrollImage>
          <ScrollImage reveal="left" strength={6}>
            <Img name="deluxe-12" alt="Private gazebo with white curtains overlooking the garden" sizes="(min-width:1024px) 40vw, 130vw" />
          </ScrollImage>
        </div>
      </div>
    </section>
  );
}
