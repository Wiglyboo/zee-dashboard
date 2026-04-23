import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { usePlan } from "@/state/PlanContext";
import { Button } from "@/components/ui/button";
import { StatusPill, KindPill, PriorityChip } from "@/components/StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { fmtDateLong, fmtDate, daysBetween, reasonLabel } from "@/lib/format";
import { Pencil, Calendar, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DelayReason } from "@/lib/types";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = usePlan();
  const project = state.projects.find((p) => p.id === id);

  const [open, setOpen] = useState(false);
  const [newDate, setNewDate] = useState(project?.newDate.slice(0, 10) ?? "");
  const [reason, setReason] = useState<DelayReason>("estimation");

  if (!project) return <div className="container px-6 py-10">Project not found.</div>;

  const slipped = daysBetween(project.targetDate, project.newDate);
  const initials = (n: string) => n.split(" ").map((s) => s[0]).slice(0, 2).join("");

  const submitDelivery = () => {
    if (!newDate) { toast.error("Pick a date"); return; }
    dispatch({ type: "UPDATE_DELIVERY", projectId: project.id, newDate: new Date(newDate).toISOString(), reason, actor: "Neha Verma" });
    toast.success("Delivery date updated");
    setOpen(false);
  };

  return (
    <div className="container max-w-[1200px] space-y-10 px-10 py-12 pb-32 animate-fade-in">
      <div className="flex items-start justify-between gap-10">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">{project.name}</h1>
            <PriorityChip priority={project.priority} />
            <KindPill kind={project.kind} />
            <StatusPill status={project.status} />
          </div>
          <p className="mt-4 text-base font-bold text-neo-text/40 tracking-wide uppercase tracking-[0.1em]">{project.successMetric}</p>
        </div>
        <div className="flex gap-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate(`/projects/${project.id}/edit`)} 
            className="h-14 px-8 gap-3 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-text font-black border-none micro-border rounded-2xl transition-all duration-300"
          >
            <Pencil className="h-5 w-5 opacity-40" /> Edit
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="h-14 px-8 gap-3 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-2xl transition-all duration-300">
                <Calendar className="h-5 w-5 opacity-70" /> Update Delivery
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-[2.5rem] p-10 max-w-md">
              <DialogHeader><DialogTitle className="text-2xl font-black text-neo-text tracking-tight mb-6">Update Delivery Date</DialogTitle></DialogHeader>
              <div className="space-y-8 pt-2">
                <div className="space-y-3">
                  <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Original Plan</Label>
                  <div className="h-14 bg-concave shadow-neo-inset rounded-2xl flex items-center px-6 text-neo-text/60 font-black font-mono-num">{fmtDateLong(project.targetDate)}</div>
                </div>
                <div className="space-y-3">
                  <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">New delivery date</Label>
                  <Input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" />
                </div>
                <div className="space-y-3">
                  <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Reason for shift</Label>
                  <Select value={reason} onValueChange={(v) => setReason(v as DelayReason)}>
                    <SelectTrigger className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6"><SelectValue /></SelectTrigger>
                    <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2">
                      <SelectItem value="scope_change" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">Scope change</SelectItem>
                      <SelectItem value="tech_feasibility" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">Tech feasibility</SelectItem>
                      <SelectItem value="estimation" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">Estimation increase</SelectItem>
                      <SelectItem value="adhoc" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">Ad-hoc project</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter className="mt-10 gap-4">
                <Button variant="ghost" onClick={() => setOpen(false)} className="h-14 px-8 text-sm font-black text-neo-text/40 hover:text-neo-text hover:bg-concave rounded-2xl">Cancel</Button>
                <Button onClick={submitDelivery} className="h-14 px-10 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-full transition-all duration-300">Save Update</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border animate-in slide-in-from-bottom-2 duration-500">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 mb-6">Key Owners</p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-concave shadow-neo-inset p-4 rounded-[2rem] micro-border">
              <Avatar className="h-12 w-12 shadow-neo-outset-sm border-none"><AvatarFallback className="bg-convex text-xs font-black text-neo-primary">{initials(project.businessPoc || "—")}</AvatarFallback></Avatar>
              <div><p className="text-sm font-black text-neo-text tracking-tight">{project.businessPoc || "—"}</p><p className="text-[10px] font-bold text-neo-text/30 uppercase tracking-widest mt-1">Business POC</p></div>
            </div>
            <div className="flex items-center gap-4 bg-concave shadow-neo-inset p-4 rounded-[2rem] micro-border">
              <Avatar className="h-12 w-12 shadow-neo-outset-sm border-none"><AvatarFallback className="bg-convex text-xs font-black text-neo-primary">{initials(project.productPoc)}</AvatarFallback></Avatar>
              <div><p className="text-sm font-black text-neo-text tracking-tight">{project.productPoc}</p><p className="text-[10px] font-bold text-neo-text/30 uppercase tracking-widest mt-1">Product POC</p></div>
            </div>
          </div>
        </div>

        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border animate-in slide-in-from-bottom-2 duration-700">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 mb-6">Delivery Timeline</p>
          <div className="space-y-4 font-black">
            <div className="flex justify-between items-center bg-concave shadow-neo-inset px-6 py-4 rounded-2xl micro-border"><span className="text-[10px] text-neo-text/30 tracking-widest uppercase">Target</span><span className="font-mono-num text-neo-text/60">{fmtDate(project.targetDate)}</span></div>
            <div className="flex justify-between items-center bg-concave shadow-neo-inset px-6 py-4 rounded-2xl micro-border"><span className="text-[10px] text-neo-text/30 tracking-widest uppercase">Current</span><span className={cn("font-mono-num", slipped > 0 ? "text-status-high" : "text-status-on-track")}>{fmtDate(project.newDate)}</span></div>
            <div className="flex justify-between items-center bg-convex shadow-neo-outset px-6 py-4 rounded-2xl micro-border"><span className="text-[10px] text-neo-text/30 tracking-widest uppercase">Slip Delta</span><span className={cn("font-mono-num drop-shadow-sm", slipped > 0 ? "text-status-high" : "text-status-on-track")}>{slipped > 0 ? `+${slipped} Days` : "On Track"}</span></div>
          </div>
        </div>

        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border animate-in slide-in-from-bottom-2 duration-1000">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 mb-6">Resource Mix (E / T / D)</p>
          <div className="grid grid-cols-3 gap-4">
            {(["E","T","D"] as const).map((k) => (
              <div key={k} className="rounded-2xl bg-concave shadow-neo-inset p-5 text-center micro-border">
                <p className="text-[10px] font-black text-neo-text/30 uppercase tracking-[0.2em] mb-2">{k}</p>
                <p className="font-mono-num text-xl font-black text-neo-text">{project.currentResources[k]}<span className="text-xs text-neo-text/30 ml-1">/ {project.plannedResources[k]}</span></p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-10 shadow-neo-outset micro-border">
        <h3 className="text-xl font-black tracking-tight text-neo-text mb-8">Delivery Audit Log</h3>
        {project.deliveryHistory.length === 0 ? (
          <div className="bg-concave shadow-neo-inset p-8 rounded-[2rem] text-center micro-border">
            <p className="text-sm font-bold text-neo-text/30 tracking-wide">No historical date shifts recorded for this project.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {project.deliveryHistory.map((h) => (
              <div key={h.id} className="flex items-center gap-6 rounded-[2rem] bg-concave shadow-neo-inset p-6 transition-all hover:scale-[1.005] micro-border">
                <div className="flex items-center gap-4 bg-convex shadow-neo-outset-sm px-4 py-2 rounded-xl micro-border">
                  <span className="font-mono-num text-[10px] font-black text-neo-text/30 line-through">{fmtDate(h.fromDate)}</span>
                  <ArrowRight className="h-4 w-4 text-status-adhoc animate-pulse" />
                  <span className="font-mono-num text-xs font-black text-neo-text">{fmtDate(h.toDate)}</span>
                </div>
                <span className="rounded-full bg-neo-primary/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-neo-primary shadow-neo-inset-sm">{reasonLabel[h.reason]}</span>
                <div className="ml-auto text-right">
                  <span className="block text-[11px] font-black text-neo-text/60">{h.actor}</span>
                  <span className="block text-[10px] font-bold text-neo-text/20 uppercase tracking-widest mt-1">{fmtDate(h.timestamp)}</span>
                </div>
                {h.requestId && (
                  <Link to={`/requests/${h.requestId}`} className="h-10 w-10 flex items-center justify-center rounded-full bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary transition-all">
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
