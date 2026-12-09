"use client";

import { useState } from "react";
import Icon from "../Icon";
import { Reveal } from "../Motion";
import { site } from "@/lib/site";

const field =
  "mt-1 block w-full rounded-xl border border-green/20 bg-ivory px-4 text-[16px] text-ink placeholder:text-muted/70 transition focus:border-green focus:outline-none focus:ring-2 focus:ring-green/25";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const next: Record<string, string> = {};
    if (!String(f.get("name") || "").trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(f.get("email") || ""))) next.email = "Please enter a valid email, e.g. name@example.com.";
    if (!String(f.get("message") || "").trim()) next.message = "Please write a short message.";
    setErrors(next);
    const firstBad = Object.keys(next)[0];
    if (firstBad) {
      (form.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
      return;
    }
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone: ${f.get("phone") || "-"}\n\n${f.get("message")}`;
    window.location.href = `mailto:${site.emails[0]}?subject=${encodeURIComponent("Enquiry from the website")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="frame frame-last bg-cream">
      <div className="grid h-full lg:grid-rows-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="wrap flex flex-col justify-center gap-5 py-[var(--section-y)]">
          <Reveal>
            <h2 id="contact-title" className="h-section text-green">Plan your stay</h2>
            <p className="mt-2 max-w-[36ch] text-[17px] text-muted">Questions about rooms, tours or a romantic dinner? We reply quickly.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="grid gap-2.5 text-[16px] text-ink">
              <li>
                <a href={site.mapLink} target="_blank" rel="noopener" className="flex gap-3 hover:text-green">
                  <Icon name="pin" size={20} className="mt-0.5 shrink-0 text-green" /> {site.address}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" size={20} className="mt-0.5 shrink-0 text-green" />
                <span className="flex flex-wrap gap-x-4">
                  {site.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/[^+\d]/g, "")}`} className="hover:text-green">{p}</a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Icon name="mail" size={20} className="mt-0.5 shrink-0 text-green" />
                <span className="grid">
                  {site.emails.map((m) => (
                    <a key={m} href={`mailto:${m}`} className="break-all hover:text-green">{m}</a>
                  ))}
                </span>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.14}>
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-green">
              <Icon name="whatsapp" size={18} /> Chat on WhatsApp
            </a>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center bg-ivory px-[var(--gutter)] py-[var(--section-y)] lg:px-10">
          <Reveal>
            <form onSubmit={onSubmit} noValidate className="grid gap-3" aria-describedby={sent ? "form-status" : undefined}>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-[15px] text-green">
                  Name
                  <input name="name" required autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} className={`${field} h-12`} />
                  {errors.name && <span id="err-name" className="mt-1 block text-[14px] text-[#b42318]">{errors.name}</span>}
                </label>
                <label className="text-[15px] text-green">
                  Email
                  <input name="email" type="email" inputMode="email" required autoComplete="email" spellCheck={false} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} className={`${field} h-12`} />
                  {errors.email && <span id="err-email" className="mt-1 block text-[14px] text-[#b42318]">{errors.email}</span>}
                </label>
              </div>
              <label className="text-[15px] text-green">
                Phone <span className="text-muted">(optional)</span>
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={`${field} h-12`} />
              </label>
              <label className="text-[15px] text-green">
                Message
                <textarea name="message" required rows={3} maxLength={500} aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-message" : undefined} className={`${field} resize-none py-3`} />
                {errors.message && <span id="err-message" className="mt-1 block text-[14px] text-[#b42318]">{errors.message}</span>}
              </label>
              <button type="submit" className="btn btn-green justify-self-start">
                Send message <Icon name="arrow" size={18} />
              </button>
              {sent && (
                <p id="form-status" role="status" className="text-[15px] text-green">
                  Your email app is opening with the message ready to send.
                </p>
              )}
            </form>
          </Reveal>
        </div>

        <div className="relative h-[50svh] lg:h-full">
          <iframe
            src={site.mapEmbed}
            title="Map: The Manja Retreat Lovina, Tukadmungga, Buleleng"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[15%]"
          />
        </div>
      </div>
    </section>
  );
}
