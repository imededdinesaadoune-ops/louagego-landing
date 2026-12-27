import type { ReactNode } from "react";
import { House, Route, Ticket } from "lucide-react";
import { LogoMark } from "./ui";
import { cn } from "../lib/cn";

export function PhoneFrame({ children, className, active = 0 }: { children: ReactNode; className?: string; active?: number }) {
  const tabs = [
    { label: "Accueil", icon: House },
    { label: "Trajets", icon: Route },
    { label: "Mes places", icon: Ticket },
  ];
  return (
    <div
      className={cn(
        "relative mx-auto w-[300px] rounded-[46px] bg-gradient-to-b from-[#2a3940] via-[#111b20] to-[#0b1418] p-[10px] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.07),inset_0_1px_0_rgb(255_255_255/0.12)] sm:w-[320px]",
        className,
      )}
    >
      {/* side buttons */}
      <span className="absolute -left-[2px] top-28 h-10 w-[3px] rounded-l bg-[#2a3940]" />
      <span className="absolute -left-[2px] top-44 h-16 w-[3px] rounded-l bg-[#2a3940]" />
      <span className="absolute -right-[2px] top-36 h-20 w-[3px] rounded-r bg-[#2a3940]" />
      <div className="relative flex h-[600px] flex-col overflow-hidden rounded-[37px] bg-ink-900 sm:h-[640px]">
        {/* status bar */}
        <div className="flex items-center justify-between px-7 pt-3 text-[11px] font-semibold text-white">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-[2px]">
              {[4, 6, 8, 10].map((h) => <span key={h} className="w-[3px] rounded-sm bg-white" style={{ height: h }} />)}
            </span>
            <span className="ml-1 h-[10px] w-[20px] rounded-[3px] border border-white/70 p-[1px]"><span className="block h-full w-3/4 rounded-[1px] bg-white" /></span>
          </span>
        </div>
        {/* app header */}
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 pb-3 pt-4">
          <div className="flex items-center gap-2">
            <LogoMark className="h-7 w-7" />
            <div className="leading-none">
              <div className="font-display text-[12px] font-bold text-white">LouageGo</div>
              <div className="mt-0.5 text-[8px] text-slate-400">Le louage, simplifié.</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="flex rounded-full border border-white/15 p-0.5 text-[9px] font-bold">
              <span className="rounded-full bg-brand-500 px-2 py-0.5 text-ink-950">FR</span>
              <span className="px-1.5 py-0.5 font-arabic text-slate-400">ع</span>
            </div>
            <span className="rounded-full bg-brand-500 px-2.5 py-1 text-[9px] font-bold text-ink-950">Réserver</span>
          </div>
        </div>
        <div className="relative flex-1 overflow-hidden">{children}</div>
        {/* tab bar */}
        <div className="grid grid-cols-3 border-t border-white/[0.07] bg-ink-850 px-2 pb-5 pt-2.5">
          {tabs.map((t, i) => (
            <div key={t.label} className={cn("flex flex-col items-center gap-1 text-[9px] font-semibold", i === active ? "text-brand-400" : "text-slate-500")}>
              <t.icon className="h-4 w-4" />
              {t.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
