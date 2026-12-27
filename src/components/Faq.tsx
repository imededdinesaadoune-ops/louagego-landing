import { useState } from "react";
import { MessageCircle, Plus } from "lucide-react";
import { Reveal, SectionHeader } from "./ui";
import { FAQ } from "../data";
import { cn } from "../lib/cn";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            center={false}
            eyebrow="FAQ"
            title={<>Avant <span className="text-gradient">de monter</span>.</>}
            subtitle="Une question sur une ligne, un ticket, un forfait ? Écrivez-nous, on répond — en français et en arabe."
          />
          <Reveal delay={240}>
            <a href="mailto:contact@louagego.tn" className="group mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 pr-5 transition-all hover:border-white/20 hover:bg-white/[0.06]">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 text-brand-400 transition-transform group-hover:scale-110"><MessageCircle className="h-5 w-5" /></span>
              <span>
                <span className="block text-sm font-semibold text-white">Parler à l'équipe</span>
                <span className="block text-xs text-slate-500">Support 24/7 · réponse en moins de 24 h</span>
              </span>
            </a>
          </Reveal>
        </div>

        <div className="space-y-3">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <Reveal key={f.q} delay={i * 60}>
                <div className={cn("rounded-2xl border transition-all duration-500", on ? "border-white/[0.12] bg-white/[0.04]" : "border-white/[0.06] hover:border-white/[0.1]")}>
                  <h3>
                    <button
                      id={`faq-q-${i}`}
                      aria-expanded={on}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(on ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span className={cn("font-display text-base font-semibold transition-colors sm:text-[17px]", on ? "text-white" : "text-slate-200")}>{f.q}</span>
                      <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500", on ? "rotate-45 border-brand-500 bg-brand-500 text-ink-950" : "border-white/10 text-slate-400")}>
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={cn("grid transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)]", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-[15px] leading-relaxed text-slate-400 sm:px-6">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
