import { usePlan } from "@/state/PlanContext";
import { fmtDateTime } from "@/lib/format";
import { Check, X, GitPullRequest, Clock, Calendar, FolderPlus, Pencil } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const iconFor = (type: string) => {
  switch (type) {
    case "request_created": return { I: GitPullRequest, cls: "bg-status-adhoc-soft text-status-adhoc" };
    case "approved": return { I: Check, cls: "bg-status-on-track-soft text-status-on-track" };
    case "rejected": return { I: X, cls: "bg-status-high-soft text-status-high" };
    case "timeline_shift": return { I: Calendar, cls: "bg-status-slight-soft text-status-slight" };
    case "project_created": return { I: FolderPlus, cls: "bg-status-planned-soft text-status-planned" };
    case "project_updated": return { I: Pencil, cls: "bg-secondary text-foreground" };
    case "delivery_updated": return { I: Calendar, cls: "bg-status-slight-soft text-status-slight" };
    default: return { I: Clock, cls: "bg-secondary text-muted-foreground" };
  }
};

export default function AuditLog() {
  const { state } = usePlan();
  const grouped: Record<string, typeof state.audit> = {};
  state.audit.forEach((a) => {
    const day = new Date(a.timestamp).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    (grouped[day] ||= []).push(a);
  });

  return (
    <div className="container max-w-[900px] space-y-12 px-10 py-12 pb-32 animate-fade-in">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">Audit Log</h1>
        <p className="mt-3 text-base font-bold text-neo-text/40 tracking-wide uppercase tracking-[0.1em]">Chronological record of every system event</p>
      </header>

      <div className="space-y-12">
        {Object.entries(grouped).map(([day, entries]) => (
          <div key={day}>
            <div className="flex items-center gap-4 mb-6 ml-4">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-neo-text/30">{day}</h3>
              <div className="flex-1 h-px bg-neo-shadow/10 shadow-sm" />
            </div>
            <div className="space-y-4">
              {entries.map((a) => {
                const { I, cls } = iconFor(a.type);
                return (
                  <div key={a.id} className="flex items-start gap-5 rounded-3xl border-none bg-dashboard-bg p-5 shadow-neo-outset micro-border transition-all hover:scale-[1.01]">
                    <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-convex shadow-neo-outset-sm micro-border", cls)}>
                      <I className="h-5 w-5 stroke-[2.5]" />
                    </div>
                    <div className="min-w-0 flex-1 pt-1">
                      <p className="text-base font-black text-neo-text tracking-tight leading-snug">{a.summary}</p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex items-center gap-2 rounded-full bg-concave shadow-neo-inset px-3 py-1.5 micro-border">
                          <Avatar className="h-5 w-5 shadow-neo-outset-sm border-none">
                            <AvatarFallback className="bg-dashboard-bg text-[9px] font-black text-neo-text/60">{a.actor.split(" ").map((n) => n[0]).join("").slice(0, 2)}</AvatarFallback>
                          </Avatar>
                          <span className="text-[10px] font-black uppercase tracking-widest text-neo-text/50">{a.actor}</span>
                        </div>
                        <span className="text-neo-text/20 font-black">•</span>
                        <span className="font-mono-num text-[10px] font-black text-neo-text/30 uppercase tracking-widest">{fmtDateTime(a.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
