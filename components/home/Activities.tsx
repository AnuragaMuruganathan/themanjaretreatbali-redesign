import Img from "../Img";
import Icon from "../Icon";
import { Reveal } from "../Motion";
import { activities, site } from "@/lib/site";

export default function Activities() {
  return (
    <section id="activities" aria-labelledby="activities-title" className="frame flex flex-col bg-cream">
      <div className="wrap flex flex-wrap items-end justify-between gap-4 py-[clamp(20px,2.6vw,36px)]">
        <Reveal>
          <h2 id="activities-title" className="h-section text-green">Feel Bali’s true adventure</h2>
          <p className="mt-2 max-w-[52ch] text-[17px] text-muted">Tours, yoga and spa, arranged by our team from the retreat.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-green">
            <Icon name="whatsapp" size={18} /> Book on WhatsApp
          </a>
        </Reveal>
      </div>

      <ul className="grid min-h-0 flex-1 grid-cols-2 gap-[var(--gap)] lg:grid-cols-[1.25fr_1fr_1fr_1.25fr] lg:grid-rows-2">
        {activities.map((a, i) => (
          <Reveal as="li" key={a.name} delay={(i % 4) * 0.06} y={30} className="group relative h-[44svh] min-h-[220px] overflow-hidden bg-green-deep lg:h-auto lg:min-h-0">
            <a href={site.whatsapp} target="_blank" rel="noopener" aria-label={`Ask about the ${a.name} on WhatsApp`} className="absolute inset-0 z-10 focus-visible:outline-offset-[-4px]" />
            <Img
              name={a.img}
              alt={a.name}
              sizes="(min-width:1024px) 45vw, 100vw"
              className="img-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-green-deep/85 via-green-deep/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-[clamp(14px,1.4vw,22px)] text-cream">
              <h3 className="text-[clamp(1.05rem,1.3vw,1.3rem)] leading-snug">{a.name}</h3>
              <p className="mt-0.5 text-[15px] text-cream/85">{a.price}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
