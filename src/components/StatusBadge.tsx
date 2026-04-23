import { ProjectStatus, ProjectKind, Urgency } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusMap: Record<ProjectStatus, { label: string; cls: string; dot: string }> = {
  on_track: { label: "On Track", cls: "bg-status-on-track-soft text-status-on-track", dot: "bg-status-on-track" },
  at_risk: { label: "At Risk", cls: "bg-status-slight-soft text-status-slight", dot: "bg-status-slight" },
  delayed: { label: "Delayed", cls: "bg-status-high-soft text-status-high", dot: "bg-status-high" },
  delivered: { label: "Delivered", cls: "bg-status-planned-soft text-status-planned", dot: "bg-status-planned" },
};

export const StatusPill = ({ status }: { status: ProjectStatus }) => {
  const s = statusMap[status];
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest shadow-neo-inset-sm bg-neo-shadow/10 micro-border", s.cls.split(" ").pop())}>
      <span className={cn("h-1.5 w-1.5 rounded-full shadow-neo-outset-sm", s.dot)} />
      {s.label}
    </span>
  );
};

export const KindPill = ({ kind }: { kind: ProjectKind }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.15em] shadow-neo-inset-sm micro-border",
      kind === "adhoc" ? "bg-neo-primary/10 text-neo-primary" : "bg-neo-shadow/10 text-neo-text/40"
    )}
  >
    {kind === "adhoc" ? "Ad-hoc" : "Planned"}
  </span>
);

const urg: Record<Urgency, string> = {
  low: "bg-secondary text-muted-foreground",
  medium: "bg-status-slight-soft text-status-slight",
  high: "bg-status-high-soft text-status-high",
};

export const UrgencyPill = ({ urgency }: { urgency: Urgency }) => (
  <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.15em] shadow-neo-inset-sm micro-border", urg[urgency].split(" ").pop())}>
    {urgency}
  </span>
);

export const PriorityChip = ({ priority }: { priority: 1 | 2 | 3 }) => {
  const colors = {
    1: "text-status-high shadow-neo-outset-sm bg-status-high/5",
    2: "text-status-slight shadow-neo-outset-sm bg-status-slight/5",
    3: "text-neo-text/40 shadow-neo-inset-sm bg-neo-shadow/10",
  };
  return (
    <span className={cn("inline-flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-black micro-border transition-all", colors[priority])}>
      P{priority}
    </span>
  );
};

export const RequestStatusPill = ({ status }: { status: "awaiting_reply" | "approved" | "rejected" }) => {
  const map = {
    awaiting_reply: { label: "Awaiting Reply", cls: "text-status-slight" },
    approved: { label: "Approved", cls: "text-status-on-track" },
    rejected: { label: "Rejected", cls: "text-status-high" },
  };
  const s = map[status];
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest shadow-neo-inset-sm bg-neo-shadow/10 micro-border", s.cls)}>
      {s.label}
    </span>
  );
};
