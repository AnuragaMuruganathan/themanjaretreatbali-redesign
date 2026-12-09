"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Fade/rise once on entry. Final layout is reserved from the start (transform + opacity only). */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 22,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  as?: "div" | "li" | "p" | "h2" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

/**
 * Image frame with a scroll-scrubbed parallax (scale + drift) and an optional clip-path reveal.
 * Everything stays clipped inside the frame, so nothing moves into another section.
 */
export function ScrollImage({
  children,
  className = "",
  reveal = "none",
  strength = 8,
}: {
  children: React.ReactNode;
  className?: string;
  reveal?: "none" | "up" | "left" | "right";
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const inner = el.firstElementChild as HTMLElement | null;
      if (inner) {
        gsap.fromTo(
          inner,
          { yPercent: -strength / 2, scale: 1 + strength / 70 },
          {
            yPercent: strength / 2,
            scale: 1 + strength / 70,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }
      if (reveal !== "none") {
        const from = { up: "inset(18% 0% 0% 0%)", left: "inset(0% 22% 0% 0%)", right: "inset(0% 0% 0% 22%)" }[reveal];
        gsap.fromTo(
          el,
          { clipPath: from },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: 0.6 } },
        );
      }
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`overflow-hidden ${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} ${className}`}>
      <div className="absolute inset-0 will-change-transform">{children}</div>
    </div>
  );
}

/** Refresh ScrollTrigger once fonts/images settle. */
export function ScrollRefresh() {
  useGSAP(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  });
  return null;
}
