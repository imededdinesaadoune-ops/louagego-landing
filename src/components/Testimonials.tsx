import { Quote, Star } from "lucide-react";
import { Reveal, SectionHeader, Spotlight } from "./ui";
import { TESTIMONIALS } from "../data";
import { images } from "../assets";
import { cn } from "../lib/cn";

function Card({ t, delay }: { t: (typeof TESTIMONIALS)[number]; delay: number }) {
  return (
    <Reveal delay={delay} className="break-inside-avoid pb-4">
      <Spotlight className="group rounded-3xl border border-white/[0.07] bg-ink-850 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/15">
        <figure>
          <div className="flex items-center justify-between">
            <div className="flex gap-0.5" aria-label={`Note : ${t.rating} sur 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={cn("h-4 w-4", i < t.rating ? "fill-brand-400 text-brand-400" : "text-slate-700")} />
              ))}
            </div>
            <Quote className="h-6 w-6 text-white/10 transition-colors group-hover:text-brand-500/40" />
          </div>
          <blockquote className="mt-4 text-[15px] leading-relaxed text-slate-300">« {t.text} »</blockquote>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-brand-500/25 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-300">
            <Star className="h-3 w-3 fill-current" /> {t.route}
          </p>
          <figcaption className="mt-6 flex items-center gap-3">
            <img src={images[t.image]} alt="" className="h-10 w-10 rounded-full object-cover" />
            <span>
              <span className="block text-sm font-semibold text-white">{t.name}</span>
              <span className="block text-xs text-slate-500">{t.role}</span>
            </span>
          </figcaption>
        </figure>
      </Spotlight>
    </Reveal>
  );
}

export function Testimonials() {
  return (
    <section id="temoignages" className="relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Témoignages"
          title={<>Des places tenues, <span className="text-gradient">entre Tunis, Sfax et Djerba</span>.</>}
          subtitle="Ils réservent leur louage avec LouageGo. Voici ce qu'ils en disent."
        />
        <div className="mt-16 columns-1 gap-4 md:columns-2 lg:columns-3">
          {TESTIMONIALS.map((t, i) => <Card key={t.name} t={t} delay={(i % 3) * 100} />)}
        </div>
      </div>
    </section>
  );
}
