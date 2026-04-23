import { Project } from "@/lib/types";
import { daysBetween, fmtDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Zap } from "lucide-react";

const statusBar: Record<Project["status"], string> = {
  on_track: "bg-status-on-track",
  delivered: "bg-status-planned",
  at_risk: "bg-status-slight",
  delayed: "bg-status-high",
};

export const GanttTimeline = ({ projects }: { projects: Project[] }) => {
  if (projects.length === 0) return null;
  const earliest = projects.reduce((min, p) => (new Date(p.startDate) < new Date(min) ? p.startDate : min), projects[0].startDate);
  const latest = projects.reduce((max, p) => {
    const end = new Date(p.newDate) > new Date(p.targetDate) ? p.newDate : p.targetDate;
    return new Date(end) > new Date(max) ? end : max;
  }, projects[0].targetDate);
  const totalDays = Math.max(daysBetween(earliest, latest), 30);
  const today = new Date().toISOString();
  const todayPct = Math.max(0, Math.min(100, (daysBetween(earliest, today) / totalDays) * 100));

  // week ticks
  const ticks: { pct: number; label: string }[] = [];
  for (let i = 0; i <= totalDays; i += 14) {
    const d = new Date(earliest);
    d.setDate(d.getDate() + i);
    ticks.push({ pct: (i / totalDays) * 100, label: fmtDate(d.toISOString()) });
  }

  return (
    <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-10 shadow-neo-outset-lg micro-border mt-12 animate-fade-in">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl font-black tracking-tight text-neo-text drop-shadow-sm">Quarter Timeline</h3>
          <p className="text-sm font-bold text-neo-text/40 mt-1">Planned vs current delivery dates</p>
        </div>
        <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.15em] text-neo-text/40">
          <span className="flex items-center gap-3"><span className="h-2 w-5 rounded-full bg-neo-shadow/30 shadow-neo-inset-sm" /> Planned</span>
          <span className="flex items-center gap-3"><span className="h-2 w-5 rounded-full shadow-neo-outset-sm" style={{ background: "var(--neo-primary)"}} /> Current</span>
        </div>
      </div>

      <div className="relative">
        {/* tick row */}
        <div className="relative ml-56 mb-6 h-8 border-b border-neo-shadow/10">
          {ticks.map((t, i) => (
            <div key={i} className="absolute -translate-x-1/2 text-[10px] font-black font-mono-num text-neo-text/30" style={{ left: `${t.pct}%` }}>
              {t.label}
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {projects.map((p) => {
            const startPct = (daysBetween(earliest, p.startDate) / totalDays) * 100;
            const plannedW = (daysBetween(p.startDate, p.targetDate) / totalDays) * 100;
            const currentW = (daysBetween(p.startDate, p.newDate) / totalDays) * 100;
            const slipped = daysBetween(p.targetDate, p.newDate);
            return (
              <HoverCard key={p.id} openDelay={120}>
                <HoverCardTrigger asChild>
                  <div className="group flex items-center gap-4 rounded-2xl py-3 px-4 transition-all hover:bg-concave hover:shadow-neo-inset duration-300">
                    <div className="w-52 shrink-0 truncate pr-4 text-xs font-black tracking-tight">
                      <span className="text-neo-text drop-shadow-sm">{p.name}</span>
                      <span className="ml-2 text-neo-text/30">{(p.productPoc ?? "—").split(" ")[0]}</span>
                    </div>
                    <div className="relative h-4 flex-1 bg-neo-shadow/10 rounded-full shadow-neo-inset-sm micro-border">
                      {/* Planned ghost bar */}
                      <div
                        className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-neo-shadow/40 shadow-neo-inset-sm opacity-50"
                        style={{ left: `${startPct}%`, width: `${Math.max(plannedW, 0.5)}%` }}
                      />
                      {/* Current solid bar */}
                      <div
                        className={cn("absolute top-1/2 h-3.5 -translate-y-1/2 rounded-full shadow-neo-outset-sm transition-all duration-1000", statusBar[p.status])}
                        style={{ left: `${startPct}%`, width: `${Math.max(currentW, 0.5)}%` }}
                      />
                      {p.kind === "adhoc" && (
                        <div
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-2.5 rounded-full bg-neo-primary p-1 text-white shadow-neo-outset-sm micro-border"
                          style={{ left: `${startPct}%` }}
                        >
                          <Zap className="h-2 w-2 drop-shadow-sm" />
                        </div>
                      )}
                    </div>
                    <div className="w-24 shrink-0 text-right text-[10px] font-black font-mono-num uppercase tracking-widest">
                      {slipped > 0 ? <span className="text-status-high drop-shadow-sm">+{slipped}d Delay</span> : <span className="text-status-on-track drop-shadow-sm opacity-50">On Time</span>}
                    </div>
                  </div>
                </HoverCardTrigger>
                <HoverCardContent className="w-72 p-0 bg-dashboard-bg border-none shadow-neo-outset-lg rounded-[2rem] overflow-hidden" side="top" sideOffset={12}>
                  <div className="bg-convex border-b border-neo-shadow/10 px-6 py-4 shadow-neo-outset-sm">
                    <p className="text-base font-black text-neo-text drop-shadow-sm">{p.name}</p>
                    <p className="mt-1 text-[11px] font-bold text-neo-text/40 tracking-wider uppercase">{p.productPoc} · {p.category}</p>
                  </div>
                  <div className="p-6 space-y-5">
                    <div className="grid grid-cols-3 gap-4 text-[11px] font-black uppercase tracking-widest text-neo-text/40">
                      <div><div>ENG</div><div className="font-mono-num text-neo-text text-sm mt-1">{p.currentResources.E}/{p.plannedResources.E}</div></div>
                      <div><div>TEST</div><div className="font-mono-num text-neo-text text-sm mt-1">{p.currentResources.T}/{p.plannedResources.T}</div></div>
                      <div><div>DES</div><div className="font-mono-num text-neo-text text-sm mt-1">{p.currentResources.D}/{p.plannedResources.D}</div></div>
                    </div>
                    <div className="pt-4 border-t border-neo-shadow/10 text-[11px] font-black uppercase tracking-widest text-neo-text/40 space-y-2">
                      <div className="flex justify-between"><span>TARGET</span><span className="font-mono-num text-neo-text">{fmtDate(p.targetDate)}</span></div>
                      <div className="flex justify-between"><span>NEW</span><span className="font-mono-num text-neo-text drop-shadow-sm">{fmtDate(p.newDate)}</span></div>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            );
          })}
        </div>

        {/* Today line */}
        <div className="pointer-events-none absolute top-0 bottom-0 ml-56" style={{ left: `${todayPct}%` }}>
          <div className="absolute top-0 bottom-0 w-px bg-neo-primary/40 shadow-neo-outset-sm" />
          <div className="absolute -top-3 -translate-x-1/2 rounded-full bg-convex shadow-neo-outset px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] text-neo-primary micro-border">Today</div>
        </div>
      </div>
    </div>
  );

};
