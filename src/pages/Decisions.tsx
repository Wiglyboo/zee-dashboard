import { Link } from "react-router-dom";
import { usePlan } from "@/state/PlanContext";
import { fmtDateTime } from "@/lib/format";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Decisions() {
  const { state } = usePlan();
  const decided = state.requests.filter((r) => r.status !== "awaiting_reply");
  const pending = state.requests.filter((r) => r.status === "awaiting_reply");

  return (
    <div className="container max-w-[1100px] space-y-12 px-10 py-12 pb-32 animate-fade-in">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">Decisions</h1>
        <p className="mt-3 text-base font-bold text-neo-text/40 tracking-wide uppercase tracking-[0.1em]">Pending approvals and historical trade-off records</p>
      </header>

      <section>
        <div className="flex items-center gap-4 mb-6 ml-4">
          <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40">Awaiting decision</h2>
          <span className="h-6 w-10 flex items-center justify-center rounded-lg bg-convex shadow-neo-outset-sm text-[11px] font-black text-neo-primary micro-border">{pending.length}</span>
        </div>
        <div className="space-y-6">
          {pending.length === 0 && (
            <div className="rounded-[3rem] border-none bg-concave shadow-neo-inset p-16 text-center micro-border">
              <p className="text-lg font-black text-neo-text/40 italic">All caught up. No decisions pending. ✨</p>
            </div>
          )}
          {pending.map((r) => (
            <Link 
              key={r.id} 
              to={`/requests/${r.id}`} 
              className="block rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset transition-all hover:scale-[1.01] hover:shadow-neo-outset-lg micro-border group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-status-slight shadow-lg" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-xl font-black text-neo-text tracking-tight group-hover:text-neo-primary transition-colors">{r.title}</p>
                  <p className="mt-2 text-xs font-bold text-neo-text/40 uppercase tracking-widest">{r.requestedBy} · <span className="font-mono-num">{fmtDateTime(r.createdAt)}</span> · impacts {r.impacts.length} projects</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="rounded-full bg-convex shadow-neo-outset-sm px-5 py-2 text-[10px] font-black uppercase tracking-widest text-status-slight micro-border">Pending Approval</span>
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-convex shadow-neo-outset-sm micro-border transition-all group-hover:bg-concave group-hover:shadow-neo-inset">
                    <ArrowRight className="h-4 w-4 text-neo-primary transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-4 mb-6 ml-4">
          <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40">Historical Archive</h2>
          <span className="h-6 w-10 flex items-center justify-center rounded-lg bg-convex shadow-neo-outset-sm text-[11px] font-black text-neo-text/40 micro-border">{decided.length}</span>
        </div>
        <div className="space-y-6">
          {decided.map((r) => (
            <Link 
              key={r.id} 
              to={`/requests/${r.id}`} 
              className="flex items-center gap-6 rounded-[2.5rem] border-none bg-dashboard-bg p-6 shadow-neo-outset transition-all hover:scale-[1.01] micro-border group"
            >
              <div className={cn(
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-convex shadow-neo-outset-sm micro-border transition-transform group-hover:scale-110",
                r.status === "approved" ? "text-status-on-track" : "text-status-high"
              )}>
                {r.status === "approved" ? <Check className="h-6 w-6 stroke-[3]" /> : <X className="h-6 w-6 stroke-[3]" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg font-black text-neo-text tracking-tight">{r.title}</p>
                <p className="mt-1 text-xs font-bold text-neo-text/40 uppercase tracking-widest">
                  {r.status === "approved" ? "Approved" : "Rejected"} by <span className="text-neo-text/60">{r.decidedBy}</span> · <span className="font-mono-num">{r.decidedAt && fmtDateTime(r.decidedAt)}</span>
                </p>
                {r.decisionComment && (
                  <div className="mt-3 rounded-xl bg-concave shadow-neo-inset p-4 micro-border">
                    <p className="text-xs font-bold italic text-neo-text/50 leading-relaxed">"{r.decisionComment}"</p>
                  </div>
                )}
              </div>
              <div className="h-10 w-10 flex items-center justify-center rounded-full bg-convex shadow-neo-outset-sm micro-border transition-all group-hover:bg-concave group-hover:shadow-neo-inset">
                <ArrowRight className="h-4 w-4 text-neo-primary transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
