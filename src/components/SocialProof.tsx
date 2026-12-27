import { Bus, MapPin } from "lucide-react";
import { CountUp, Reveal } from "./ui";
import { ROUTES, STATIONS, STATS } from "../data";

export function SocialProof() {
  return (
    <section aria-label="LouageGo en chiffres" className="relative border-y border-white/[0.06] bg-ink-950/40 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-center text-sm font-medium text-slate-500">Le louage, simplifié — de Tunis à Tataouine, des voyageurs aux conducteurs</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.06] bg-white/[0.06] lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="bg-ink-900 px-5 py-8 text-center transition-colors hover:bg-ink-850">
              <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                <CountUp to={s.to} decimals={0} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-slate-400">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-14 space-y-4">
        <div className="mask-fade-x overflow-hidden">
          <div className="marquee-track flex w-max animate-marquee gap-3">
            {[...ROUTES, ...ROUTES].map((r, i) => (
              <span key={i} aria-hidden={i >= ROUTES.length} className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-brand-500/40 hover:text-white">
                <Bus className="h-4 w-4 text-brand-400" /> {r.from} → {r.to}
                <span className="text-xs text-slate-500">· {r.price}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="mask-fade-x overflow-hidden">
          <div className="marquee-track flex w-max animate-marquee-rev gap-3">
            {[...STATIONS, ...STATIONS].map((s, i) => (
              <span key={i} aria-hidden={i >= STATIONS.length} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-slate-500 transition-colors hover:text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-slate-600" /> {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
