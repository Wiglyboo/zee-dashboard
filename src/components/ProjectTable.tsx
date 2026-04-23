import { Project } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { KindPill, PriorityChip, StatusPill } from "./StatusBadge";
import { fmtDate, daysBetween, reasonLabel } from "@/lib/format";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Zap } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const ResourceDelta = ({ planned, current, label }: { planned: number; current: number; label: string }) => {
  const diff = current - planned;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex items-center gap-1.5 rounded-full border-none shadow-neo-outset-sm bg-convex px-3 py-1.5 text-[10px] font-black font-mono-num text-neo-text micro-border">
          <span className="text-neo-text/40">{label}</span>
          <span>{planned}</span>
          {diff !== 0 && (
            <>
              <span className="text-neo-text/30">→</span>
              <span className={cn("drop-shadow-sm", diff < 0 ? "text-status-high" : "text-status-on-track")}>{current}</span>
            </>
          )}
        </span>
      </TooltipTrigger>
      <TooltipContent className="bg-dashboard-bg border-none shadow-neo-outset rounded-xl font-bold text-xs p-2">
        {label === "E" ? "Engineers" : label === "T" ? "Testers" : "Designers"}: planned {planned}, current {current}
      </TooltipContent>
    </Tooltip>
  );
};

export const ProjectTable = ({ projects }: { projects: Project[] }) => (
  <div className="overflow-hidden rounded-[2.5rem] border-none bg-dashboard-bg shadow-neo-outset-lg micro-border mt-12 animate-fade-in p-4">
    <Table>
      <TableHeader>
        <TableRow className="border-b border-neo-shadow/20 hover:bg-transparent">
          <TableHead className="w-[28%] font-black text-neo-text/40 uppercase tracking-[0.2em] text-[10px] pb-6 px-6">Project</TableHead>
          <TableHead className="font-black text-neo-text/40 uppercase tracking-[0.2em] text-[10px] pb-6">Category</TableHead>
          <TableHead className="font-black text-neo-text/40 uppercase tracking-[0.2em] text-[10px] pb-6">Resources</TableHead>
          <TableHead className="font-black text-neo-text/40 uppercase tracking-[0.2em] text-[10px] pb-6">Dates</TableHead>
          <TableHead className="w-[18%] font-black text-neo-text/40 uppercase tracking-[0.2em] text-[10px] pb-6">Progress</TableHead>
          <TableHead className="font-black text-neo-text/40 uppercase tracking-[0.2em] text-[10px] pb-6 px-6">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((p) => {
          const slipped = daysBetween(p.targetDate, p.newDate);
          return (
            <TableRow key={p.id} className="group border-b border-neo-shadow/10 hover:bg-concave hover:shadow-neo-inset transition-all duration-300">
              <TableCell className="px-6 py-5">
                <Link to={`/projects/${p.id}`} className="flex items-center gap-5 hover:opacity-80 transition-opacity">
                  <Avatar className="h-12 w-12 shadow-neo-inset micro-border border-none shrink-0">
                    <AvatarFallback className="bg-concave shadow-neo-inset text-neo-primary text-xs font-black">
                      {p.productPoc.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="truncate font-black text-neo-text text-base tracking-tight">{p.name}</span>
                      <PriorityChip priority={p.priority} />
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs font-bold text-neo-text/40">
                      <span>{p.productPoc}</span>
                      <KindPill kind={p.kind} />
                      {p.impactedBy && p.impactedBy.length > 0 && (
                        <Tooltip>
                          <TooltipTrigger><Zap className="h-3.5 w-3.5 text-status-adhoc drop-shadow-sm" /></TooltipTrigger>
                          <TooltipContent>Impacted by ad-hoc request</TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                  </div>
                </Link>
              </TableCell>
              <TableCell>
                <span className="rounded-full shadow-neo-inset bg-neo-shadow/10 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest text-neo-text/60">{p.category}</span>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-2.5">
                  <ResourceDelta planned={p.plannedResources.E} current={p.currentResources.E} label="E" />
                  <ResourceDelta planned={p.plannedResources.T} current={p.currentResources.T} label="T" />
                  <ResourceDelta planned={p.plannedResources.D} current={p.currentResources.D} label="D" />
                </div>
              </TableCell>
              <TableCell>
                <div className="text-[11px] font-black tracking-wider">
                  <div className="flex items-center gap-3 font-mono-num">
                    <span className="text-neo-text/30 w-5">TD</span>
                    <span className="text-neo-text/60">{fmtDate(p.targetDate)}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono-num mt-1.5">
                    <span className="text-neo-text/30 w-5">ND</span>
                    <span className={cn("text-neo-text/80", slipped > 0 && "text-status-high drop-shadow-sm")}>{fmtDate(p.newDate)}</span>
                    {slipped > 0 && <span className="text-status-high drop-shadow-sm">+{slipped}d</span>}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="space-y-3">
                  <div className="h-2.5 w-full overflow-hidden rounded-full shadow-neo-inset bg-neo-shadow/20 micro-border">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-1000 shadow-neo-outset-sm",
                        p.status === "delivered" && "bg-status-planned",
                        p.status === "on_track" && "bg-status-on-track",
                        p.status === "at_risk" && "bg-status-slight",
                        p.status === "delayed" && "bg-status-high"
                      )}
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-black text-neo-text/30 uppercase tracking-[0.15em]">
                    <span className="font-mono-num">{p.progress}% Complete</span>
                    {p.delayReason && <span>{reasonLabel[p.delayReason]}</span>}
                  </div>
                </div>
              </TableCell>
              <TableCell className="px-6"><StatusPill status={p.status} /></TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  </div>
);
