import { useEffect, useState } from "react";
import { Armchair, Bus, CalendarCheck, Check, ChevronDown, MapPin, Search, Send, Ticket, Users, QrCode } from "lucide-react";
import { PhoneFrame } from "./Phone";
import { Reveal, SectionHeader } from "./ui";
import { STEPS } from "../data";
import { cn } from "../lib/cn";

const STEP_ICONS = [Search, Ticket, Bus];
const DURATION = 5500;

function Field({ label, value, icon: Icon }: { label: string; value: string; icon: typeof MapPin }) {
  return (
    <div>
      <div className="mb-1 text-[9px] font-semibold uppercase tracking-wider text-slate-500">{label}</div>
      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[11px] text-white">
        <Icon className="h-3.5 w-3.5 text-brand-400" /> <span className="flex-1">{value}</span> <ChevronDown className="h-3 w-3 text-slate-500" />
      </div>
    </div>
  );
}

function ScreenSearch() {
  return (
    <div className="screen-in space-y-3 p-4">
      <h4 className="font-display text-base font-bold text-white">Rechercher un louage</h4>
      <Field label="Départ" value="Tunis" icon={MapPin} />
      <Field label="Arrivée" value="Sousse" icon={MapPin} />
      <Field label="Date" value="Sam. 12 déc. · 1 place" icon={CalendarCheck} />
      <div className="flex flex-wrap gap-1.5">
        {["Tunis → Sfax", "Tunis → Djerba", "Tunis → Bizerte"].map((r) => (
          <span key={r} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] text-slate-300">{r}</span>
        ))}
      </div>
      <div className="rounded-xl bg-brand-500 py-2.5 text-center text-[11px] font-bold text-ink-950">Rechercher un louage</div>
      <p className="text-center text-[9px] text-slate-500">La réservation est gratuite. Vous payez votre place, au conducteur.</p>
    </div>
  );
}

function ScreenReserve() {
  const [seat, setSeat] = useState(1);
  return (
    <div className="screen-in space-y-3 p-4">
      <div className="flex items-center justify-between">
        <h4 className="font-display text-base font-bold text-white">Tunis → Sousse</h4>
        <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[9px] font-bold text-emerald-300">08:30</span>
      </div>
      <p className="text-[10px] text-slate-500">Bab Alioua · 2 h 15 · 13,5 TND / place</p>
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3">
        <div className="mb-2 text-center text-[8.5px] font-semibold uppercase tracking-wider text-slate-500">Choisissez votre siège</div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="col-span-2 mb-1 rounded-lg bg-white/[0.05] py-1.5 text-center text-[8px] uppercase tracking-wider text-slate-500">Chauffeur</div>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              onClick={() => setSeat(n)}
              className={cn(
                "rounded-lg border py-2 text-[10px] font-semibold transition-all",
                seat === n ? "border-brand-400 bg-brand-500 text-ink-950" : "border-white/[0.08] bg-white/[0.03] text-slate-300",
                [4, 7].includes(n) && "opacity-40 line-through",
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2.5 text-[11px]">
        <span className="flex items-center gap-1.5 text-white"><Armchair className="h-3.5 w-3.5 text-brand-400" /> Siège {seat}</span>
        <span className="font-display font-bold text-white">13,5 <span className="text-[9px] text-slate-400">TND</span></span>
      </div>
      <div className="rounded-xl bg-brand-500 py-2.5 text-center text-[11px] font-bold text-ink-950">Confirmer la réservation</div>
    </div>
  );
}

function ScreenTicket() {
  return (
    <div className="screen-in flex h-full flex-col items-center p-5 text-center">
      <div className="relative mt-2">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-400/40" />
        <span className="relative grid h-16 w-16 place-items-center rounded-full bg-emerald-400 text-ink-950"><Check className="h-8 w-8" strokeWidth={3} /></span>
      </div>
      <h4 className="mt-4 font-display text-lg font-bold text-white">Place confirmée</h4>
      <p className="mt-1 text-[11px] text-slate-400">Ticket LG-4K92 · siège 1 · Tunis → Sousse</p>
      <div className="mt-4 w-full rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
        <div className="mx-auto grid h-20 w-20 grid-cols-5 gap-1">
          {Array.from({ length: 25 }).map((_, i) => (
            <span key={i} className={cn("rounded-[3px]", [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 1, 7, 13, 19, 23].includes(i) ? "bg-white" : "bg-white/15")} />
          ))}
        </div>
        <div className="mt-3 space-y-2 text-left text-[11px]">
          {[["Trajet", "Tunis → Sousse"], ["Départ", "08:30 · Bab Alioua"], ["Siège", "1"], ["Prix payé", "13,5 TND"]].map(([k, v]) => (
            <div key={k} className="flex justify-between"><span className="text-slate-500">{k}</span><span className="font-semibold text-white">{v}</span></div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex w-full items-center gap-2 rounded-xl border border-brand-500/30 bg-brand-500/10 px-3 py-2.5 text-left">
        <QrCode className="h-4 w-4 shrink-0 text-brand-400" />
        <p className="text-[10px] leading-snug text-brand-200">Montrez ce ticket au conducteur à la montée. Bon voyage !</p>
      </div>
    </div>
  );
}

const SCREENS = [ScreenSearch, ScreenReserve, ScreenTicket];

export function Showcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => { setActive((a) => (a + 1) % STEPS.length); setCycle((c) => c + 1); }, DURATION);
    return () => window.clearTimeout(id);
  }, [active, paused, cycle]);

  const Screen = SCREENS[active];

  return (
    <section id="comment" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-500/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Comment ça marche"
          title={<>Du trajet au ticket, <span className="text-gradient">en 3 étapes</span>.</>}
          subtitle="Pas de file sous le hangar, pas de place promise à la voix. Votre siège vous attend."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <ol className="space-y-3" role="tablist" aria-label="Étapes">
              {STEPS.map((s, i) => {
                const on = i === active;
                const Icon = STEP_ICONS[i] ?? Users;
                return (
                  <Reveal as="li" key={s.title} delay={i * 90}>
                    <button
                      role="tab"
                      aria-selected={on}
                      onClick={() => { setActive(i); setCycle((c) => c + 1); }}
                      className={cn(
                        "group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500",
                        on ? "border-white/[0.12] bg-white/[0.05] shadow-[0_20px_50px_-25px_rgb(0_0_0/0.8)]" : "border-transparent hover:bg-white/[0.025]",
                      )}
                    >
                      <div className="flex gap-4">
                        <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-all duration-500", on ? "bg-brand-500 text-ink-950 shadow-[0_8px_24px_-8px_rgb(245_165_36/0.8)]" : "bg-white/[0.05] text-slate-400 group-hover:text-white")}>
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display text-xs font-semibold text-brand-400">{s.n}</span>
                            <h3 className={cn("font-display text-lg font-semibold transition-colors", on ? "text-white" : "text-slate-300")}>{s.title}</h3>
                          </div>
                          <div className={cn("grid transition-all duration-500", on ? "mt-1.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                            <p className="overflow-hidden text-sm leading-relaxed text-slate-400">{s.text}</p>
                          </div>
                        </div>
                      </div>
                      {on && (
                        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/[0.05]">
                          <span key={cycle} className="progress-bar block h-full bg-gradient-to-r from-brand-500 to-brand-300" style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" }} />
                        </span>
                      )}
                    </button>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          <Reveal className="order-1 lg:order-2">
            <div className="relative">
              <div aria-hidden className="absolute inset-x-10 bottom-0 top-10 rounded-full bg-brand-500/20 blur-[90px]" />
              <PhoneFrame active={active === 0 ? 1 : active === 1 ? 0 : 2}>
                <div key={active} className="h-full" role="tabpanel" aria-label={STEPS[active].title}>
                  <Screen />
                </div>
              </PhoneFrame>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
