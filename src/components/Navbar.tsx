import { useEffect, useState } from "react";
import { Ticket, Menu, X } from "lucide-react";
import { Logo } from "./ui";
import { cn } from "../lib/cn";

const LINKS = [
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#comment", label: "Comment ça marche" },
  { href: "#avantages", label: "Avantages" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#faq", label: "FAQ" },
];

export function LangToggle({ className }: { className?: string }) {
  const [lang, setLang] = useState<"fr" | "ar">("fr");
  const [toast, setToast] = useState(false);
  const pick = (l: "fr" | "ar") => {
    setLang(l);
    if (l === "ar") {
      setToast(true);
      window.setTimeout(() => { setToast(false); setLang("fr"); }, 2200);
    }
  };
  return (
    <div className={cn("relative", className)}>
      <div role="group" aria-label="Langue" className="relative flex rounded-full border border-white/12 bg-white/[0.03] p-0.5 text-xs font-bold">
        <span
          aria-hidden
          className={cn(
            "absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-full bg-brand-500 shadow-[0_4px_14px_-4px_rgb(245_165_36/0.8)] transition-transform duration-300",
            lang === "fr" ? "translate-x-0" : "translate-x-full",
          )}
        />
        <button onClick={() => pick("fr")} aria-pressed={lang === "fr"} className={cn("relative z-10 w-9 rounded-full py-1.5 transition-colors", lang === "fr" ? "text-ink-950" : "text-slate-400 hover:text-white")}>FR</button>
        <button onClick={() => pick("ar")} aria-pressed={lang === "ar"} lang="ar" className={cn("relative z-10 w-9 rounded-full py-1.5 font-arabic transition-colors", lang === "ar" ? "text-ink-950" : "text-slate-400 hover:text-white")}>ع</button>
      </div>
      <div
        role="status"
        className={cn(
          "pointer-events-none absolute right-0 top-full mt-3 whitespace-nowrap rounded-xl border border-white/10 bg-ink-800/95 px-3 py-2 text-xs text-slate-200 shadow-xl backdrop-blur transition-all duration-300",
          toast ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
        )}
      >
        <span lang="ar" className="font-arabic">النسخة العربية متوفرة في التطبيق</span>
      </div>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Navigation principale"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-4",
          scrolled || open ? "glass bg-ink-900/70 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.7)]" : "border border-transparent",
        )}
      >
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                  active === l.href.slice(1) ? "text-white" : "text-slate-400 hover:text-white",
                )}
              >
                {l.label}
                <span className={cn("absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gradient-to-r from-brand-400 to-transparent transition-transform duration-500", active === l.href.slice(1) ? "scale-x-100" : "scale-x-0")} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <LangToggle className="hidden sm:block" />
          <a href="#cta" className="hidden items-center gap-2 rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-ink-950 shadow-[0_8px_24px_-8px_rgb(245_165_36/0.8)] transition-all hover:-translate-y-0.5 hover:bg-brand-400 sm:inline-flex">
            <Ticket className="h-4 w-4" /> Réserver une place
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
          >
            <span className="relative h-5 w-5">
              <Menu className={cn("absolute inset-0 h-5 w-5 transition-all duration-300", open ? "rotate-90 opacity-0" : "opacity-100")} />
              <X className={cn("absolute inset-0 h-5 w-5 transition-all duration-300", open ? "opacity-100" : "-rotate-90 opacity-0")} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl glass bg-ink-900/90 transition-all duration-500 lg:hidden",
          open ? "max-h-[520px] opacity-100" : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <ul className="p-3">
          {LINKS.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }} className={cn("transition-all duration-500", open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0")}>
              <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3.5 font-medium text-slate-200 hover:bg-white/5">
                {l.label}
                <span className="text-slate-600">→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] p-4">
          <LangToggle />
          <a href="#cta" onClick={() => setOpen(false)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-ink-950">
            <Ticket className="h-4 w-4" /> Réserver une place
          </a>
        </div>
      </div>
    </header>
  );
}
