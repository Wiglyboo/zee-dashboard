import { Link, useNavigate } from "react-router-dom";
import { usePlan } from "@/state/PlanContext";
import { UrgencyPill, RequestStatusPill } from "@/components/StatusBadge";
import { fmtDateTime, fmtDate } from "@/lib/format";
import { ArrowRight, GitPullRequest, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Requests() {
  const { state } = usePlan();
  const navigate = useNavigate();
  const reqs = state.requests.filter((r) => r.quarter === state.quarter);

  return (
    <div className="container max-w-[1100px] space-y-10 px-10 py-12 pb-32 animate-fade-in">
      <header className="flex items-end justify-between mb-10">
        <div>
          <h1 className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">Ad-hoc Requests</h1>
          <p className="mt-3 text-base font-bold text-neo-text/40 tracking-wide uppercase tracking-[0.1em]">All change requests this quarter</p>
        </div>
        <Button 
          onClick={() => navigate("/requests/new")} 
          className="h-14 px-8 gap-3 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-full transition-all duration-300"
        >
          <Plus className="h-5 w-5" /> New Request
        </Button>
      </header>

      <div className="space-y-6">
        {reqs.length === 0 && (
          <div className="rounded-[3rem] border-none bg-concave shadow-neo-inset p-20 text-center micro-border">
            <p className="text-xl font-black text-neo-text/40 italic">No requests yet — quarter is on plan ✨</p>
          </div>
        )}
        {reqs.map((r) => (
          <Link
            key={r.id}
            to={`/requests/${r.id}`}
            className="group flex items-center gap-6 rounded-[2.5rem] border-none bg-dashboard-bg p-6 shadow-neo-outset transition-all hover:scale-[1.01] hover:shadow-neo-outset-lg micro-border"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-convex shadow-neo-outset-sm text-neo-primary micro-border transition-transform group-hover:scale-110">
              <GitPullRequest className="h-7 w-7" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-4">
                <h3 className="truncate font-display text-xl font-black text-neo-text tracking-tight">{r.title}</h3>
                <UrgencyPill urgency={r.urgency} />
                <RequestStatusPill status={r.status} />
              </div>
              <p className="mt-2 line-clamp-1 text-sm font-bold text-neo-text/60 leading-relaxed">{r.description}</p>
              <p className="mt-3 text-[10px] font-black uppercase tracking-[0.15em] text-neo-text/30 flex items-center gap-2">
                <span className="text-neo-text/60">{r.requestedBy}</span>
                <span className="h-1 w-1 rounded-full bg-neo-text/20" />
                <span>{r.category}</span>
                <span className="h-1 w-1 rounded-full bg-neo-text/20" />
                <span>Target {fmtDate(r.targetDate)}</span>
                <span className="h-1 w-1 rounded-full bg-neo-text/20" />
                <span className="text-neo-primary/60">Impacts {r.impacts.length} projects</span>
                <span className="h-1 w-1 rounded-full bg-neo-text/20" />
                <span className="font-mono-num">{fmtDateTime(r.createdAt)}</span>
              </p>
            </div>
            <div className="h-12 w-12 flex items-center justify-center rounded-full bg-convex shadow-neo-outset-sm micro-border transition-all group-hover:bg-concave group-hover:shadow-neo-inset">
              <ArrowRight className="h-5 w-5 text-neo-primary transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
