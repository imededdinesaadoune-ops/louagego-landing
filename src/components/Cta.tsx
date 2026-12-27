import { useState, type FormEvent } from "react";
import { ArrowRight, Check, CircleCheckBig, Lock, Smartphone, Sparkles, Ticket } from "lucide-react";
import { GhostButton, PrimaryButton, Reveal } from "./ui";
import { images } from "../assets";
import { cn } from "../lib/cn";

export function Cta() {
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8) { setState("error"); return; }
    setState("loading");
    window.setTimeout(() => setState("done"), 900);
  };

  return (
    <section id="cta" className="relative px-3 py-16 sm:px-5 sm:py-24">
      <Reveal>
        <div className="noise relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-white/[0.08]">
          <img
            src={images.coast}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-ink-950/95 via-ink-900/90 to-ink-900/70" />
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 animate-blob rounded-full bg-brand-500/30 blur-[100px]" />
          <div aria-hidden className="absolute -bottom-32 left-10 h-80 w-80 animate-blob rounded-full bg-cyan-500/15 blur-[100px] [animation-delay:-8s]" />

          <div className="relative grid gap-12 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-brand-400" /> Réservation gratuite · 8 places · 24 gouvernorats
              </span>
              <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Votre prochaine place est <span className="text-gradient">déjà là.</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
                Huit sièges, un ticket, tout le pays. Cherchez la ligne — on tient la place.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryButton href="#top">
                  <Ticket className="h-4 w-4" /> Réserver un louage <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </PrimaryButton>
                <GhostButton href="#tarifs">Je suis conducteur</GhostButton>
              </div>
            </div>

            <div className="glass rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500 text-ink-950"><Smartphone className="h-5 w-5" /></span>
                <div>
                  <p className="font-display text-lg font-semibold text-white">Soyez prévenu du lancement</p>
                  <p className="text-sm text-slate-400">Le lien de téléchargement vous est envoyé par SMS.</p>
                </div>
              </div>

              {state === "done" ? (
                <div className="screen-in mt-6 flex items-start gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4" role="status">
                  <CircleCheckBig className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-semibold text-white">C'est noté !</p>
                    <p className="text-sm text-slate-300">Vérifiez vos SMS au +216 {phone}. Bienvenue chez LouageGo 🎉</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-6" noValidate>
                  <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-slate-400">Numéro de téléphone</label>
                  <div className={cn("mt-2 flex items-center rounded-xl border bg-ink-900/60 transition-colors focus-within:border-brand-400", state === "error" ? "border-red-400/60" : "border-white/10")}>
                    <span className="border-r border-white/10 px-3.5 py-3.5 text-sm font-semibold text-slate-300">🇹🇳 +216</span>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      placeholder="20 123 456"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); if (state === "error") setState("idle"); }}
                      aria-invalid={state === "error"}
                      aria-describedby="phone-help"
                      className="w-full bg-transparent px-3.5 py-3.5 text-white placeholder:text-slate-600 outline-none"
                    />
                  </div>
                  <p id="phone-help" className={cn("mt-2 text-xs", state === "error" ? "text-red-300" : "text-slate-500")}>
                    {state === "error" ? "Veuillez saisir un numéro valide à 8 chiffres." : "Aucun spam. Un seul SMS avec le lien."}
                  </p>
                  <button type="submit" disabled={state === "loading"} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-ink-950 transition-all hover:bg-brand-300 active:scale-[0.98] disabled:opacity-70">
                    {state === "loading" ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" /> : <>Me prévenir <ArrowRight className="h-4 w-4" /></>}
                  </button>
                </form>
              )}

              <ul className="mt-6 grid grid-cols-2 gap-2 text-xs text-slate-400">
                {["iOS & Android", "Français & arabe", "Conducteurs vérifiés", "0 frais cachés"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-brand-400" />{t}</li>
                ))}
              </ul>
              <p className="mt-5 flex items-center gap-1.5 text-[11px] text-slate-500"><Lock className="h-3 w-3" /> Vos données restent en Tunisie et ne sont jamais revendues.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
