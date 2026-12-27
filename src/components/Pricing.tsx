import { ArrowRight, Check, Heart, Sparkles, Ticket } from "lucide-react";
import { Reveal, SectionHeader, Spotlight } from "./ui";
import { DRIVER_PLANS } from "../data";
import { cn } from "../lib/cn";

export function Pricing() {
  return (
    <section id="tarifs" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-40 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Tarifs conducteurs"
          title={<>Des forfaits simples. <span className="text-gradient">Aucune commission</span> sur vos courses.</>}
          subtitle="La réservation est gratuite pour les voyageurs. Pour les conducteurs, un forfait simple qui ouvre les réservations en ligne."
        />

        <Reveal delay={200} className="mt-8 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-4 py-1.5 text-sm text-emerald-300">
            <Heart className="h-4 w-4" /> Pour les passagers : <strong className="font-semibold">réservation gratuite</strong>, et le Pass Priorité à 1 TND / jour.
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-slate-300">
            <Ticket className="h-3.5 w-3.5 text-brand-400" /> Pass Priorité : accès prioritaire aux meilleures places, −10 % sur chaque trajet, support dédié — 7, 30 ou 90 jours.
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {DRIVER_PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 110} className={cn(p.popular && "lg:-mt-4 lg:mb-[-16px]")}>
              <Spotlight
                className={cn(
                  "relative flex h-full flex-col rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 sm:p-8",
                  p.popular
                    ? "ring-gradient bg-gradient-to-b from-ink-700 to-ink-850 shadow-[0_30px_80px_-30px_rgb(245_165_36/0.35)]"
                    : "border border-white/[0.07] bg-ink-850",
                )}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-brand-400 to-brand-500 px-3 py-1 text-xs font-bold text-ink-950 shadow-lg">
                    <Sparkles className="h-3 w-3" /> Le plus choisi
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-1.5 text-sm text-slate-400">{p.desc}</p>
                <div className="mt-6 flex items-end gap-1.5">
                  <span className="screen-in font-display text-5xl font-bold tracking-tight text-white">{p.price}</span>
                  <span className="mb-1.5 text-sm text-slate-400">{p.unit}</span>
                </div>
                <p className="mt-1 h-5 text-xs text-slate-500">
                  {p.note}
                  {p.save ? <span className="ml-2 rounded-full bg-brand-500/15 px-2 py-0.5 text-xs font-semibold text-brand-300">{p.save}</span> : null}
                </p>

                <a
                  href="#cta"
                  className={cn(
                    "group mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98]",
                    p.popular ? "bg-brand-500 text-ink-950 hover:bg-brand-400 hover:shadow-[0_12px_30px_-10px_rgb(245_165_36/0.8)]" : "border border-white/12 bg-white/[0.04] text-white hover:bg-white/[0.08]",
                  )}
                >
                  {p.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>

                <ul className="mt-8 space-y-3 border-t border-white/[0.07] pt-7">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                      <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", p.popular ? "bg-brand-500/20 text-brand-300" : "bg-white/[0.06] text-slate-300")}>
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className={cn(f.includes("commission") && "font-semibold text-emerald-300")}>{f}</span>
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
