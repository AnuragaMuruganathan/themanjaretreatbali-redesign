import images from "@/lib/images.json";

type ImgData = { w: number; h: number; widths: number[] };
const data = images as Record<string, ImgData>;

export function imgSrc(name: string, width = 1280) {
  const d = data[name];
  if (!d) throw new Error(`Unknown image ${name}`);
  if (!d.widths.length) return `/img/${name}.webp`;
  const w = d.widths.find((x) => x >= width) ?? d.widths.at(-1)!;
  return `/img/${name}-${w}.webp`;
}

export function imgRatio(name: string) {
  const d = data[name];
  return d.w / d.h;
}

export function imgSrcSet(name: string) {
  const d = data[name];
  return d.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ");
}

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  position?: string;
};

/** Responsive, pre-optimised WebP (no Vercel image optimisation). */
export default function Img({ name, alt, sizes = "100vw", priority, className = "img-cover", style, position }: Props) {
  const d = data[name];
  if (!d) throw new Error(`Unknown image ${name}`);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imgSrc(name, 1280)}
      srcSet={d.widths.length ? imgSrcSet(name) : undefined}
      sizes={d.widths.length ? sizes : undefined}
      width={d.w}
      height={d.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={{ objectPosition: position, ...style }}
      draggable={false}
    />
  );
}
