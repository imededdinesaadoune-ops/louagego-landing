import { useState } from "react";
import { ArrowRight, BadgeCheck, Check, Clock, TrendingUp, Wallet, ShieldCheck, Eye, Star, CalendarCheck, Heart, BarChart3, type LucideIcon } from "lucide-react";
import { Reveal, SectionHeader, PrimaryButton } from "./ui";
import { BENEFITS } from "../data";
import { images } from "../assets";
import { cn } from "../lib/cn";

const ICONS: Record<string, LucideIcon> = {
  clock: Clock,
  wallet: Wallet,
  shield: ShieldCheck,
  heart: Heart,
  trend: TrendingUp,
  eye: Eye,
  chart: BarChart3,
  calendar: CalendarCheck,
  star: Star,
};

const TABS = {
  client: { ...BENEFITS.client, imgSrc: images[BENEFITS.client.img] },
  pro: { ...BENEFITS.pro, imgSrc: images[BENEFITS.pro.img] },
};

export function Benefits() {
  const [tab, setTab] = useState<"client" | "pro">("client");
  const d = TABS[tab];
  const CardIcon = ICONS[d.card.key] ?? Star;
  return (
    <section id="avantages" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Avantages"
          title={<>Pensé pour <span className="text-gradient">les deux côtés</span> du louage.</>}
          subtitle="Que vous voyagez ou que vous conduisez, LouageGo vous fait gagner du temps et de l'argent."
        />

        <Reveal delay={200} className="mt-10 flex justify-center">
          <div role="tablist" aria-label="Type d'utilisateur" className="glass relative inline-flex rounded-2xl p-1">
            <span aria-hidden className={cn("absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-xl bg-white shadow-lg transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)]", tab === "client" ? "translate-x-0" : "translate-x-full")} />
            {(["client", "pro"] as const).map((k) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("relative z-10 w-36 rounded-xl py-2.5 text-sm font-semibold transition-colors sm:w-44", tab === k ? "text-ink-950" : "text-slate-400 hover:text-white")}>
                {k === "client" ? "Passagers" : "Conducteurs"}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/[0.08] sm:aspect-[5/5]">
                {(["client", "pro"] as const).map((k) => (
                  <img
                    key={k}
                    src={TABS[k].imgSrc}
                    alt={TABS[k].alt}
                    loading="lazy"
                    className={cn("absolute inset-0 h-full w-full object-cover transition-all duration-1000", tab === k ? "scale-100 opacity-100" : "scale-110 opacity-0")}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
              </div>
              <div key={tab} className="glass screen-in absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl p-4 shadow-2xl sm:left-6 sm:right-auto sm:w-80">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-500 text-ink-950"><CardIcon className="h-5 w-5" /></span>
                <div>
                  <div className="font-display text-2xl font-bold text-white">{d.card.k}</div>
                  <div className="text-xs text-slate-400">{d.card.v}</div>
                </div>
              </div>
              <div className="glass absolute right-4 top-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white">
                <BadgeCheck className="h-4 w-4 text-emerald-400" /> Vérifié par LouageGo
              </div>
            </div>
          </Reveal>

          <div key={tab}>
            <h3 className="screen-in font-display text-2xl font-bold text-white sm:text-3xl">{d.title}</h3>
            <ul className="mt-8 space-y-5">
              {d.items.map((it, i) => {
                const Icon = ICONS[it.key] ?? Check;
                return (
                  <li key={it.t} className="screen-in group flex gap-4" style={{ animationDelay: `${100 + i * 90}ms` }}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-brand-400 transition-all duration-300 group-hover:border-brand-500/40 group-hover:bg-brand-500/10">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-white">{it.t}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-400">{it.d}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="screen-in mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "500ms" }}>
              <PrimaryButton href={tab === "client" ? "#cta" : "#tarifs"}>
                {d.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </PrimaryButton>
              <span className="flex items-center gap-1.5 text-sm text-slate-400"><Check className="h-4 w-4 text-emerald-400" /> Réservation en 2 minutes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
