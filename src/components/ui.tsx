import { useEffect, useRef, useState, type ReactNode, type ElementType, type CSSProperties, type MouseEvent } from "react";
import { cn } from "../lib/cn";

/* ---------- Intersection hook ---------- */
export function useInView<T extends Element>(options: IntersectionObserverInit = { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { ref, inView };
}

/* ---------- Reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={cn("reveal", inView && "is-visible", className)} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/* ---------- Spotlight card ---------- */
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={cn("spotlight", className)}>
      {children}
    </div>
  );
}

/* ---------- Count up ---------- */
export function CountUp({ to, duration = 1600, decimals = 0, prefix = "", suffix = "" }: { to: number; duration?: number; decimals?: number; prefix?: string; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setVal(to); return; }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  const formatted = val.toLocaleString("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ---------- Logo (marque officielle LouageGo) ---------- */
/* Géométrie relevée sur le fichier officiel fourni (icône 45 px) puis vectorisée :
   squircle orange #FFC349 → #F49C14, route blanche (2 bords + 3 bandes). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="LouageGo">
      <defs>
        <linearGradient id="lm-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC349" />
          <stop offset="1" stopColor="#F49C14" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12.5" fill="url(#lm-g)" />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="3.7">
        <path d="M20.57 10.9 L13.08 36.9" />
        <path d="M27.49 10.9 L34.98 36.9" />
      </g>
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="3.2">
        <path d="M24.03 10.5 V14.1" />
        <path d="M24.03 18.43 V22.86" />
        <path d="M24.03 29.12 V33.66" />
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("group flex items-center gap-2.5", className)} aria-label="LouageGo — accueil">
      <LogoMark className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold text-white">LouageGo</span>
        <span className="mt-0.5 text-[10.5px] font-semibold tracking-wide text-slate-400">Le louage, simplifié.</span>
      </span>
    </a>
  );
}

/* ---------- Section header ---------- */
export function SectionHeader({ eyebrow, title, subtitle, center = true }: { eyebrow: string; title: ReactNode; subtitle?: ReactNode; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.1]">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={160}>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Buttons ---------- */
export function PrimaryButton({ children, href = "#", className, onClick }: { children: ReactNode; href?: string; className?: string; onClick?: () => void }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-b from-brand-400 to-brand-500 px-6 py-3.5 font-display text-[15px] font-semibold text-ink-950 shadow-[0_10px_30px_-10px_rgb(245_165_36/0.7),inset_0_1px_0_rgb(255_255_255/0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgb(245_165_36/0.85),inset_0_1px_0_rgb(255_255_255/0.5)] active:translate-y-0 active:scale-[0.98]",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <span className="relative flex items-center gap-2">{children}</span>
    </a>
  );
}

export function GhostButton({ children, href = "#", className }: { children: ReactNode; href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3.5 font-display text-[15px] font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07] active:translate-y-0 active:scale-[0.98]",
        className,
      )}
    >
      {children}
    </a>
  );
}
