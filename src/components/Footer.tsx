import type { ReactNode } from "react";
import { Heart, MapPin } from "lucide-react";
import { Logo } from "./ui";
import { LangToggle } from "./Navbar";

const COLS = [
  { title: "Produit", links: [["Fonctionnalités", "#fonctionnalites"], ["Comment ça marche", "#comment"], ["Tarifs", "#tarifs"], ["FAQ", "#faq"]] },
  { title: "Destinations", links: [["Tunis", "#top"], ["Sousse", "#top"], ["Sfax", "#top"], ["Djerba", "#top"]] },
  { title: "Entreprise", links: [["À propos", "#"], ["Devenir conducteur", "#tarifs"], ["Contact", "mailto:contact@louagego.tn"], ["Presse", "#"]] },
  { title: "Légal", links: [["Conditions d'utilisation", "#"], ["Confidentialité", "#"], ["Cookies", "#"], ["Annulation & remboursement", "#"]] },
];

const SOCIALS: { label: string; path: ReactNode }[] = [
  { label: "Facebook", path: <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v8h4v-8h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8Z" fill="currentColor" /> },
  { label: "Instagram", path: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" /></> },
  { label: "LinkedIn", path: <path d="M6.5 8.5h-3V20h3V8.5ZM5 3.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM20.5 13.4c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.7-2.8 1.4V8.5h-3V20h3v-6c0-1.5.7-2.5 2-2.5s1.9.9 1.9 2.5v6h3.1v-6.6Z" fill="currentColor" /> },
  { label: "TikTok", path: <path d="M16.5 3h-3.2v12.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.3a6 6 0 1 0 5.1 5.9V9.1a7.6 7.6 0 0 0 4.3 1.3V7.2a4.3 4.3 0 0 1-4.3-4.2Z" fill="currentColor" /> },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950/60 pt-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              La manière la plus simple de réserver votre louage en Tunisie. Rapide, sécurisé, et partout avec vous. Le louage, simplifié.
            </p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500/40 hover:text-brand-400">
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>{s.path}</svg>
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h3 className="text-sm font-semibold text-white">{c.title}</h3>
                <ul className="mt-4 space-y-3">
                  {c.links.map(([l, h]) => (
                    <li key={l}><a href={h} className="text-sm text-slate-400 transition-colors hover:text-white">{l}</a></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-8 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} LouageGo · Tous droits réservés.</p>
          <p className="flex items-center gap-1.5">Fait en Tunisie, avec <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" /> pour la Tunisie <MapPin className="h-3.5 w-3.5" /></p>
          <LangToggle />
        </div>
      </div>
      {/* giant wordmark */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="-mb-[0.22em] text-center font-display text-[22vw] font-extrabold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.06)] lg:text-[200px]">
          LouageGo
        </p>
      </div>
    </footer>
  );
}
