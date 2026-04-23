import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePlan } from "@/state/PlanContext";
import { UrgencyPill, RequestStatusPill } from "@/components/StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Counter } from "@/components/Counter";
import { fmtDate, fmtDateTime } from "@/lib/format";
import { Check, X, ArrowRight, Clock, Zap } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const useCountdown = (iso: string) => {
  const ms = new Date(iso).getTime() - Date.now();
  const hours = Math.max(0, Math.floor(ms / 3600000));
  const days = Math.floor(hours / 24);
  return { days, hours: hours % 24, expired: ms <= 0 };
};

export default function RequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = usePlan();
  const req = state.requests.find((r) => r.id === id);
  const [comment, setComment] = useState("");
  const [pulse, setPulse] = useState(false);
  const cd = useCountdown(req?.decisionDeadline ?? new Date().toISOString());

  const impacts = useMemo(() => {
    if (!req) return [];
    return req.impacts.map((i) => {
      const project = state.projects.find((p) => p.id === i.projectId)!;
      return { project, oldDate: project.newDate, projectedDate: i.newDate, delta: i.delayDays };
    }).filter((x) => x.project);
  }, [state.projects, req]);

  if (!req) return <div className="container px-6 py-10">Request not found.</div>;

  const totalDelay = impacts.reduce((s, i) => s + i.delta, 0);
  const avgDelay = impacts.length ? Math.round(totalDelay / impacts.length) : 0;

  const decide = (decision: "approved" | "rejected") => {
    dispatch({ type: "DECIDE", requestId: req.id, decision, comment: comment || undefined, actor: "Neha Verma" });
    setPulse(true);
    if (decision === "approved") {
      toast.success(`Approved · ${impacts.length} project(s) shifted`, { description: req.title });
    } else {
      toast.error(`Rejected`, { description: req.title });
    }
    setTimeout(() => navigate("/requests"), 800);
  };

  return (    <div className="container max-w-[1300px] space-y-10 px-10 py-12 pb-32 animate-fade-in">
      <div className="overflow-hidden rounded-[3rem] border-none bg-dashboard-bg p-8 shadow-neo-outset-lg micro-border">
        <div className="flex items-start gap-8">
          <div className="relative">
            <Avatar className="h-16 w-16 shadow-neo-outset-sm border-none micro-border p-1 bg-convex">
              <AvatarFallback className="bg-concave shadow-neo-inset text-neo-primary font-black text-lg">
                {req.requestedBy.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-convex shadow-neo-outset-sm flex items-center justify-center micro-border">
              <Zap className="h-4 w-4 text-neo-primary" />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="font-display text-3xl font-black tracking-tight text-neo-text drop-shadow-sm">{req.title}</h1>
              <UrgencyPill urgency={req.urgency} />
              <span className="rounded-full shadow-neo-inset-sm bg-neo-shadow/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-neo-text/40">{req.category}</span>
              <RequestStatusPill status={req.status} />
            </div>
            <p className="mt-3 text-lg font-bold text-neo-text/60 leading-relaxed max-w-3xl">{req.description}</p>
            {req.successMetric && (
              <div className="mt-4 flex items-center gap-3 bg-concave shadow-neo-inset px-4 py-2 rounded-xl micro-border w-fit">
                <span className="text-[10px] font-black text-neo-primary uppercase tracking-widest">Metric Impact</span>
                <span className="text-sm font-bold text-neo-text/60">{req.successMetric}</span>
              </div>
            )}
            <p className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-neo-text/20">
              Requested by {req.requestedBy} · {fmtDateTime(req.createdAt)} · Target {fmtDate(req.targetDate)}
            </p>
          </div>
          {req.status === "awaiting_reply" && (
            <div className="flex flex-col items-center gap-2 rounded-[2rem] bg-concave shadow-neo-inset p-5 min-w-[140px] micro-border">
              <Clock className="h-6 w-6 text-status-slight animate-pulse" />
              <div className="text-center">
                <span className="block font-mono-num text-xl font-black text-neo-text">
                  {cd.expired ? "Overdue" : `${cd.days}d ${cd.hours}h`}
                </span>
                <span className="text-[9px] font-black uppercase tracking-widest text-neo-text/30">To Decide</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[400px_1fr]">
        <div className="space-y-10">
          <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border">
            <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 mb-6">Resources Requested</h2>
            <div className="space-y-4">
              {(["E", "T", "D"] as const).map((k) => (
                <div key={k} className="flex items-center justify-between rounded-2xl bg-concave shadow-neo-inset px-6 py-4 micro-border">
                  <span className="text-sm font-black text-neo-text/60">{k === "E" ? "Engineers" : k === "T" ? "Testers" : "Designers"}</span>
                  <span className="font-mono-num text-2xl font-black text-neo-primary drop-shadow-sm">{req.resources[k]}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 pt-8 border-t border-neo-shadow/10">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 mb-6">Impacted Projects</p>
              <div className="space-y-3">
                {impacts.map((i) => (
                  <div key={i.project.id} className="flex items-center justify-between rounded-xl bg-concave shadow-neo-inset px-4 py-3 micro-border transition-transform hover:scale-[1.02]">
                    <span className="truncate text-xs font-black text-neo-text/60 tracking-tight">{i.project.name}</span>
                    <span className="rounded-full bg-status-high shadow-neo-outset-sm px-2 py-1 text-[10px] font-black text-white font-mono-num">+{i.delta}d</span>
                  </div>
                ))}
                {impacts.length === 0 && <p className="text-xs font-bold text-neo-text/30 px-2 text-center">No projects impacted.</p>}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className={cn("rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border transition-all duration-1000", pulse && "scale-[0.98] shadow-neo-inset")}>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 mb-6">Simulated Impact Summary</p>
            <div className="flex items-end gap-3">
              <span className="text-5xl font-black tracking-tighter text-neo-text"><Counter value={impacts.length} suffix="" /></span>
              <span className="text-xl font-black text-neo-text/30 mb-1">projects delayed</span>
              <span className="mx-4 h-12 w-px bg-neo-shadow/10" />
              <span className="text-5xl font-black tracking-tighter text-status-high"><Counter value={totalDelay} suffix="d" /></span>
              <span className="text-xl font-black text-status-high/30 mb-1">total slip</span>
            </div>
            <p className="mt-6 text-sm font-bold text-neo-text/40 tracking-wide uppercase">
              Average delay: {avgDelay}d · {req.resources.E + req.resources.T + req.resources.D} total resources to be reallocated.
            </p>
          </div>

          <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border">
            <h3 className="text-xl font-black tracking-tight text-neo-text mb-8">Detailed Project Shift</h3>
            <div className="space-y-6">
              {impacts.map(({ project, oldDate, projectedDate, delta }) => (
                <div key={project.id} className="rounded-[2rem] bg-concave shadow-neo-inset p-8 micro-border group">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-lg font-black text-neo-text tracking-tight">{project.name}</span>
                    <div className="flex items-center gap-3 bg-convex shadow-neo-outset-sm px-4 py-1.5 rounded-full micro-border">
                      <span className="text-[10px] font-black text-status-high uppercase tracking-widest">Delay</span>
                      <span className="text-sm font-black text-status-high font-mono-num">+{delta} Days</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-black text-neo-text/20 uppercase tracking-[0.2em] ml-2">Original</span>
                      <span className="bg-neo-shadow/5 px-4 py-2 rounded-xl font-mono-num text-xs font-black text-neo-text/30 line-through">{fmtDate(oldDate)}</span>
                    </div>
                    <ArrowRight className="h-6 w-6 text-status-adhoc animate-pulse mt-4" />
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-black text-status-high/40 uppercase tracking-[0.2em] ml-2">Projected</span>
                      <span className="bg-convex shadow-neo-outset-sm px-5 py-2.5 rounded-xl font-mono-num text-sm font-black text-status-high micro-border">{fmtDate(projectedDate)}</span>
                    </div>
                  </div>
                </div>
              ))}
              {impacts.length === 0 && <p className="text-center py-10 text-sm font-bold text-neo-text/30">No project impacts simulated.</p>}
            </div>
          </div>

          {req.status === "awaiting_reply" ? (
            <div className="sticky bottom-6 rounded-[2.5rem] bg-dashboard-bg p-8 shadow-neo-outset-lg micro-border z-10">
              <div className="flex items-center gap-8">
                <div className="flex-1 space-y-4">
                  <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Decision Rationale</Label>
                  <Textarea
                    placeholder="Add a comment for the permanent record..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="min-h-[80px] bg-concave shadow-neo-inset border-none micro-border rounded-2xl p-6 font-bold text-neo-text placeholder:text-neo-text/20 leading-relaxed"
                  />
                </div>
                <div className="flex flex-col gap-4 min-w-[240px]">
                  <Button 
                    onClick={() => decide("approved")} 
                    className="h-14 gap-3 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-status-on-track font-black border-none micro-border rounded-full transition-all duration-300"
                  >
                    <Check className="h-5 w-5" /> Approve Shift
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => decide("rejected")} 
                    className="h-14 gap-3 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-status-high font-black border-none micro-border rounded-full transition-all duration-300"
                  >
                    <X className="h-5 w-5" /> Reject Request
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-[2rem] bg-concave shadow-neo-inset p-8 text-center micro-border">
              <div className="flex items-center justify-center gap-4 mb-4">
                <RequestStatusPill status={req.status} />
                <span className="text-sm font-black text-neo-text/60 uppercase tracking-widest">by {req.decidedBy}</span>
              </div>
              <p className="text-[10px] font-bold text-neo-text/20 uppercase tracking-[0.2em]">{req.decidedAt && fmtDateTime(req.decidedAt)}</p>
              {req.decisionComment && (
                <div className="mt-6 p-6 bg-convex shadow-neo-outset-sm rounded-[2rem] micro-border">
                  <p className="text-base font-bold text-neo-text/60 italic leading-relaxed">"{req.decisionComment}"</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
