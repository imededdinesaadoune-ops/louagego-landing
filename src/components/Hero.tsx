import { useState, type FormEvent } from "react";
import { ArrowRight, BadgeCheck, MapPin, Percent, Search, Sparkles, Star, ChevronDown, CircleCheckBig, Ticket, Bus } from "lucide-react";
import { PhoneFrame } from "./Phone";
import { GhostButton, PrimaryButton } from "./ui";
import { CITIES, QUICK_ROUTES, ROUTES } from "../data";
import { images } from "../assets";
import { cn } from "../lib/cn";

function HomeScreen() {
  return (
    <div className="relative h-full p-3">
      <div className="relative h-full overflow-hidden rounded-[22px] border border-white/[0.07] bg-gradient-to-b from-ink-800 to-ink-900 p-4">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/15 blur-2xl" />
        <span className="inline-flex items-center gap-1 rounded-full border border-brand-500/40 bg-brand-500/10 px-2 py-1 text-[8.5px] font-bold text-brand-300">
          <Ticket className="h-2.5 w-2.5" /> Réservation gratuite · 8 places
        </span>
        <h3 className="mt-3 font-display text-[21px] font-extrabold leading-[1.1] text-white">Votre place en louage, réservée en 30 secondes.</h3>
        <p className="mt-2.5 text-[10.5px] leading-relaxed text-slate-400">Choisissez la ligne, le siège et l'heure. Tout le territoire tunisien, sans la file du hangar.</p>
        <div className="mt-4 flex items-center justify-center gap-1.5 rounded-xl bg-brand-500 py-2.5 text-[11px] font-bold text-ink-950">
          <Search className="h-3 w-3" /> Rechercher un louage <ArrowRight className="h-3 w-3" />
        </div>
        <div className="mt-2 rounded-xl border border-white/10 py-2.5 text-center text-[11px] font-bold text-white">Je suis conducteur</div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[["24", "Gouvernorats"], ["8", "Places"], ["0%", "Frais cachés"]].map(([v, l]) => (
            <div key={l}>
              <div className="font-display text-lg font-extrabold text-brand-400">{v}</div>
              <div className="text-[9px] text-slate-500">{l}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-1.5">
          {QUICK_ROUTES.slice(0, 4).map(([a, b]) => (
            <div key={`${a}-${b}`} className="flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-2 py-1.5">
              <Bus className="h-3 w-3 shrink-0 text-brand-400" />
              <span className="truncate text-[7.5px] text-slate-300">{a} → {b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SearchBar() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [result, setResult] = useState<null | { n: number; f: string; t: string; price: string }>(null);
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    window.setTimeout(() => {
      const f = from || "Tunis";
      const t = to || "Sousse";
      const seed = (f.length * 7 + t.length * 13) % 60;
      const route = ROUTES.find((r) => r.from === f && r.to === t) ?? ROUTES.find((r) => r.from === t && r.to === f);
      setResult({ n: 4 + seed, f, t, price: route?.price ?? "" });
      setLoading(false);
    }, 700);
  };

  const selectCls = "w-full appearance-none bg-transparent py-3 pl-10 pr-8 text-sm font-medium text-white outline-none [&>option]:bg-ink-800";
  return (
    <div>
      <form onSubmit={submit} className="glass flex flex-col gap-1 rounded-2xl p-1.5 shadow-[0_20px_60px_-25px_rgb(0_0_0/0.8)] sm:flex-row sm:items-center" role="search" aria-label="Rechercher un louage">
        <label className="relative flex-1 rounded-xl transition-colors focus-within:bg-white/[0.05] hover:bg-white/[0.03]">
          <span className="sr-only">Départ</span>
          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={cn(selectCls, !from && "text-slate-400")}>
            <option value="">D'où partez-vous ?</option>
            {CITIES.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        </label>
        <span className="hidden h-7 w-px bg-white/10 sm:block" />
        <label className="relative flex-1 rounded-xl transition-colors focus-within:bg-white/[0.05] hover:bg-white/[0.03]">
          <span className="sr-only">Arrivée</span>
          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400" />
          <select value={to} onChange={(e) => setTo(e.target.value)} className={cn(selectCls, !to && "text-slate-400")}>
            <option value="">Où allez-vous ?</option>
            {CITIES.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        </label>
        <button type="submit" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition-all hover:bg-brand-300 active:scale-[0.97]">
          {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" /> : <Search className="h-4 w-4 transition-transform group-hover:scale-110" />}
          Rechercher
        </button>
      </form>
      <div aria-live="polite" className={cn("overflow-hidden transition-all duration-500", result ? "mt-3 max-h-20 opacity-100" : "max-h-0 opacity-0")}>
        {result && (
          <p className="flex items-center gap-2 text-sm text-slate-300">
            <CircleCheckBig className="h-4 w-4 text-emerald-400" />
            <span><strong className="text-white">{result.n} louages disponibles</strong> · {result.f} → {result.t}{result.price ? ` · dès ${result.price}` : ""}</span>
            <a href="#cta" className="ml-1 font-semibold text-brand-400 hover:text-brand-300">Voir →</a>
          </p>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {QUICK_ROUTES.map(([a, b]) => (
          <button
            key={`${a}-${b}`}
            type="button"
            onClick={() => { setFrom(a); setTo(b); }}
            className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-300 backdrop-blur transition hover:border-brand-500/40 hover:text-white"
          >
            {a} → {b}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="noise relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40">
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]" />
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(245_165_36/0.22),transparent)]" />
        <div className="absolute right-[-10%] top-[20%] h-[420px] w-[420px] animate-blob rounded-full bg-cyan-500/10 blur-[100px]" />
        <div className="absolute left-[-8%] top-[45%] h-[380px] w-[380px] animate-blob rounded-full bg-brand-600/15 blur-[100px] [animation-delay:-6s]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <div className="animate-fade-up">
            <a href="#tarifs" className="group inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 py-1 pl-1 pr-3 text-xs font-semibold text-brand-200 transition-colors hover:bg-brand-500/15">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-500 px-2 py-0.5 text-ink-950"><Percent className="h-3 w-3" />0</span>
              0 frais cachés · la réservation est gratuite
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
          <h1 className="mt-6 animate-fade-up font-display text-[42px] font-bold leading-[1.04] tracking-tight text-white [animation-delay:100ms] sm:text-6xl lg:text-[68px]">
            Réservez votre place en louage, <span className="text-gradient">en toute simplicité.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-slate-400 [animation-delay:200ms] lg:mx-0">
            8 places. Tout le territoire tunisien. Le prix affiché est le prix payé — votre siège vous attend à la station, pas dans la file.
          </p>

          <div className="mx-auto mt-8 max-w-xl animate-fade-up [animation-delay:300ms] lg:mx-0">
            <SearchBar />
          </div>

          <div className="mt-6 flex animate-fade-up flex-col justify-center gap-3 [animation-delay:400ms] sm:flex-row lg:justify-start">
            <PrimaryButton href="#comment">
              <Sparkles className="h-4 w-4" /> Réserver un louage <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </PrimaryButton>
            <GhostButton href="#tarifs">Je suis conducteur</GhostButton>
          </div>

          <div className="mt-10 flex animate-fade-up items-center justify-center gap-4 [animation-delay:500ms] lg:justify-start">
            <div className="flex -space-x-2.5">
              {[
                { src: images.amira, alt: "Amira" },
                { src: images.youssef, alt: "Youssef" },
                { src: images.sara, alt: "Sara" },
              ].map((p) => (
                <img key={p.alt} src={p.src} alt={p.alt} className="h-9 w-9 rounded-full border-2 border-ink-900 object-cover" />
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-0.5 text-brand-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                <span className="ml-1.5 text-sm font-semibold text-white">4,9/5</span>
              </div>
              <p className="text-xs text-slate-500">Ils voyagent avec LouageGo, de Tunis à Djerba</p>
            </div>
          </div>
        </div>

        {/* Phone visual */}
        <div className="relative animate-fade-up [animation-delay:250ms]">
          <div aria-hidden className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_180deg,rgb(245_165_36/0.3),rgb(34_211_238/0.12),rgb(245_165_36/0.05),rgb(245_165_36/0.3))] blur-3xl" />
          <div className="relative animate-float-slow">
            <PhoneFrame><HomeScreen /></PhoneFrame>
          </div>

          {/* floating cards */}
          <div className="glass absolute -left-2 top-16 hidden w-56 animate-float rounded-2xl p-3 shadow-2xl sm:block lg:-left-14">
            <div className="flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-xs font-bold text-white">
                AB
                <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-ink-900 bg-emerald-400" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] text-slate-400">Place confirmée</p>
                <p className="truncate text-sm font-semibold text-white">Amira · Siège 1</p>
              </div>
              <span className="font-display text-sm font-bold text-brand-400">13,5 DT</span>
            </div>
          </div>

          <div className="glass absolute -right-2 top-[46%] hidden w-52 animate-float rounded-2xl p-3 shadow-2xl [animation-delay:-2.5s] sm:block lg:-right-10">
            <div className="flex items-center gap-2 text-[11px] text-slate-400"><Bus className="h-3.5 w-3.5 text-brand-400" /> Suivi · Tunis → Sousse</div>
            <p className="mt-1.5 rounded-xl rounded-tl-sm bg-white/[0.06] px-3 py-2 text-[12.5px] text-white">Le van approche de Bab Alioua 🚐</p>
          </div>

          <div className="glass absolute bottom-16 left-0 hidden animate-float items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-2xl [animation-delay:-4s] sm:flex lg:-left-6">
            <BadgeCheck className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-sm font-semibold text-white">Conducteur vérifié</p>
              <p className="text-[11px] text-slate-400">Véhicule & identité contrôlés</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
