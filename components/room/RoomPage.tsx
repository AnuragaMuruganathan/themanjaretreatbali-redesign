import Link from "next/link";
import Img from "../Img";
import Icon from "../Icon";
import NavLink from "../NavLink";
import RoomGallery from "./RoomGallery";
import { Reveal, ScrollImage, ScrollRefresh } from "../Motion";
import { facilityLists, rooms, site, type Room } from "@/lib/site";

export default function RoomPage({ room }: { room: Room }) {
  const index = rooms.findIndex((r) => r.slug === room.slug);
  const flip = index === 1;
  const others = rooms.filter((r) => r.slug !== room.slug);

  return (
    <>
      <ScrollRefresh />
      {/* Overview */}
      <section id="overview" aria-labelledby="room-title" className="frame bg-ivory">
        <div className={`grid h-full lg:grid-rows-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <RoomGallery name={room.name} images={room.images} />
          <div className="wrap flex flex-col justify-center py-[var(--section-y)] lg:px-12">
            <Reveal>
              <h1 className="h-section text-green">{room.name}</h1>
              <p className="mt-3 max-w-[44ch] text-[17px] text-muted">{room.intro}</p>
            </Reveal>
            <ul className="mt-5 grid grid-cols-2 gap-[var(--gap)] sm:grid-cols-3">
              {room.amenities.map((a, i) => (
                <Reveal as="li" key={a.label} delay={0.03 * i} y={10} className="flex items-center gap-2.5 rounded-xl bg-cream/70 px-3 py-2.5 text-[15px] leading-tight text-green">
                  <Icon name={a.icon} size={20} className="shrink-0" />
                  {a.label}
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2} className="mt-6 flex flex-wrap gap-3">
              <a href={room.book} target="_blank" rel="noopener" className="btn btn-green">
                Book now <Icon name="arrow" size={18} />
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-line on-light text-green">
                <Icon name="whatsapp" size={18} /> Ask on WhatsApp
              </a>
              <NavLink href="/#rooms" className="inline-flex min-h-12 items-center gap-2 px-2 text-[16px] text-green-soft hover:text-green">
                <Icon name="arrow-left" size={18} /> All rooms
              </NavLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="room-facilities" aria-labelledby="fac-title" className="frame on-dark-focus bg-green text-cream">
        <div className={`grid h-full lg:grid-rows-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] ${flip ? "" : "lg:[&>*:first-child]:order-2"}`}>
          <div className="grid h-[60svh] grid-rows-[minmax(0,1.4fr)_minmax(0,1fr)] gap-[var(--gap)] lg:h-full">
            <ScrollImage reveal={flip ? "left" : "right"}>
              <Img name={room.images[5]} alt={`${room.name} interior`} sizes="(min-width:1024px) 75vw, 150vw" />
            </ScrollImage>
            <div className="grid grid-cols-2 gap-[var(--gap)]">
              <ScrollImage strength={5}>
                <Img name={room.images[6]} alt={`${room.name} detail`} sizes="(min-width:1024px) 40vw, 75vw" />
              </ScrollImage>
              <ScrollImage strength={5}>
                <Img name={room.images[7]} alt={`${room.name} detail`} sizes="(min-width:1024px) 40vw, 75vw" />
              </ScrollImage>
            </div>
          </div>
          <div className="wrap flex flex-col justify-center py-[var(--section-y)] lg:px-12">
            <Reveal>
              <h2 id="fac-title" className="h-section">Room facilities</h2>
            </Reveal>
            <div className="mt-5 grid gap-6 sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]">
              <Reveal delay={0.05}>
                <h3 className="flex items-center gap-2 text-[19px]"><Icon name="bath" size={22} /> Bathroom</h3>
                <ul className="mt-3 grid gap-1 text-[16px] font-light text-cream/90">
                  {facilityLists.bathroom.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </Reveal>
              <Reveal delay={0.1}>
                <h3 className="flex items-center gap-2 text-[19px]"><Icon name="bed" size={22} /> In your room</h3>
                <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-[16px] font-light text-cream/90">
                  {facilityLists.roomFacilities.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Other stays + booking (last section, fits with the footer) */}
      <section id="more-stays" aria-labelledby="more-title" className="frame frame-last bg-cream">
        <div className="grid h-full gap-[var(--gap)] lg:grid-rows-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="wrap flex flex-col justify-center py-[var(--section-y)]">
            <Reveal>
              <h2 id="more-title" className="h-section text-green">Book your stay</h2>
              <p className="mt-3 max-w-[34ch] text-[17px] text-muted">A break that feels like home. Or explore our other stays.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={room.book} target="_blank" rel="noopener" className="btn btn-green">
                  Book {room.short} <Icon name="arrow" size={18} />
                </a>
              </div>
            </Reveal>
          </div>
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={0.08 * i} className="h-[46svh] lg:h-full">
              <Link href={`/rooms/${o.slug}`} className="group relative block h-full overflow-hidden">
                <Img name={o.images[0]} alt={o.name} sizes="(min-width:1024px) 60vw, 150vw" className="img-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-green-deep/80 via-transparent to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-[clamp(16px,1.6vw,26px)] text-cream">
                  <span>
                    <span className="block text-[clamp(1.3rem,1.8vw,1.8rem)] font-light leading-tight">{o.name}</span>
                    <span className="mt-1 block text-[15px] text-cream/85">{o.size}, {o.units}</span>
                  </span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream text-green transition-transform group-hover:translate-x-1">
                    <Icon name="arrow" size={20} />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
