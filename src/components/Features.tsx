import { useState } from "react";
import { BadgeCheck, BadgePercent, Bus, Headphones, MapPin, QrCode, ShieldCheck, Ticket } from "lucide-react";
import { Reveal, SectionHeader, Spotlight } from "./ui";
import { PROMISES } from "../data";
import { cn } from "../lib/cn";

const PROMISE_ICONS: Record<string, typeof ShieldCheck> = {
  shield: ShieldCheck,
  price: BadgePercent,
  qr: QrCode,
  support: Headphones,
};

/* ---------- Démonstration : plan de places ---------- */
function SeatDemo() {
  const [sel, setSel] = useState<number | null>(1);
  return (
    <div className="mt-6 rounded-2xl border border-white/[0.06] bg-ink-900/60 p-4">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1.5"><Bus className="h-3.5 w-3.5 text-brand-400" /> Tunis → Sousse · 08:30</span>
        <span className="font-semibold text-white">13,5 TND / place</span>
      </div>
      <div className="mt-4 flex items-start gap-4">
        <div className="grid w-full max-w-[220px] grid-cols-2 gap-2">
          <div className="col-span-2 mb-1 flex items-center justify-center rounded-lg bg-white/[0.05] py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Chauffeur
          </div>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
            const on = sel === n;
            return (
              <button
                key={n}
                aria-pressed={on}
                onClick={() => setSel(on ? null : n)}
                className={cn(
                  "rounded-xl border py-2.5 text-sm font-semibold transition-all duration-300",
                  on
                    ? "border-brand-400 bg-brand-500 text-ink-950 shadow-[0_8px_24px_-8px_rgb(245_165_36/0.8)]"
                    : "border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white",
                )}
              >
                {n}
              </button>
            );
          })}
        </div>
        <div className="flex-1">
          <p className="text-xs text-slate-400">Votre sélection</p>
          <p className="mt-1 font-display text-2xl font-bold text-white">
            {sel ? `Siège ${sel}` : "Aucun siège"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {sel ? "Avant, couloir ou banquette. Une place confirmée ne peut pas être reprise à la portière." : "Touchez un siège — c'est le même geste que dans la réservation."}
          </p>
          <div className="mt-4 space-y-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[11px]">
            <div className="flex justify-between"><span className="text-slate-500">Place</span><span className="font-semibold text-white">{sel ? "13,5 TND" : "—"}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Frais de service</span><span className="font-semibold text-emerald-400">0 DT</span></div>
            <div className="flex justify-between border-t border-white/[0.06] pt-1.5"><span className="text-slate-500">Total</span><span className="font-semibold text-white">{sel ? "13,5 TND" : "—"}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Démonstration : suivi du van ---------- */
function TrackDemo() {
  return (
    <div className="mt-6 rounded-2xl border border-white/[0.06] bg-ink-900/60 p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-1.5 text-slate-300"><MapPin className="h-3.5 w-3.5 text-brand-400" /> Bab Alioua → Sousse</span>
        <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">En route</span>
      </div>
      <div className="relative mt-5 h-1.5 rounded-full bg-white/[0.07]">
        <div className="progress-bar h-full w-[62%] rounded-full bg-gradient-to-r from-brand-500 to-brand-300" style={{ animationDuration: "3.2s" }} />
        <span className="absolute -top-1.5 left-[62%] h-5 w-5 -translate-x-1/2 rounded-full border-2 border-ink-900 bg-brand-400 shadow-[0_0_16px_rgb(245_165_36/0.8)]" />
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-slate-500">
        <span>08:30 · Départ</span>
        <span>10:45 · Arrivée</span>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-400">
        Le van approche de la station. Vous partez au bon moment — plus besoin d'arriver une heure trop tôt.
      </p>
    </div>
  );
}

export function Features() {
  return (
    <section id="fonctionnalites" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Fonctionnalités"
          title={<>Tout ce qu'il faut pour <span className="text-gradient">chercher, réserver et voyager</span>.</>}
          subtitle="Une seule application remplace la file du hangar, les places promises et les prix discutés à la voix."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-6 lg:grid-cols-12">
          <Reveal className="md:col-span-6 lg:col-span-7">
            <Spotlight className="ring-gradient h-full rounded-3xl bg-ink-850 p-6 sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500/15 text-brand-400"><Ticket className="h-5 w-5" /></span>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">Huit places. La vôtre a un numéro.</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">Avant, couloir ou banquette arrière. Choisissez votre siège avant de monter — touchez un siège pour le sélectionner.</p>
              <SeatDemo />
            </Spotlight>
          </Reveal>

          <Reveal delay={100} className="md:col-span-6 lg:col-span-5">
            <Spotlight className="h-full rounded-3xl border border-white/[0.07] bg-ink-850 p-6 sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300"><Bus className="h-5 w-5" /></span>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">Le van approche. Vous partez.</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">Suivi en temps réel jusqu'à la station, ticket QR en poche. Le prix affiché est le prix payé.</p>
              <TrackDemo />
              <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.08] px-4 py-3">
                <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-400" />
                <p className="text-xs text-emerald-200">Ticket <strong className="font-semibold">LG-4K92</strong> · Siège 1 · aucuns frais cachés</p>
              </div>
            </Spotlight>
          </Reveal>

          {PROMISES.map((f, i) => {
            const Icon = PROMISE_ICONS[f.key] ?? ShieldCheck;
            return (
              <Reveal key={f.title} delay={i * 80} className="md:col-span-3 lg:col-span-3">
                <Spotlight className="group h-full rounded-3xl border border-white/[0.07] bg-ink-850 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/15">
                  <div className="flex flex-col gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-brand-400 transition-all duration-500 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-ink-950">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{f.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{f.text}</p>
                    </div>
                  </div>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
