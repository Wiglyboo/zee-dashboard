import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePlan } from "@/state/PlanContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Category, Urgency, ImpactedProject } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { addDays, fmtDate, daysBetween } from "@/lib/format";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

export default function NewRequest() {
  const navigate = useNavigate();
  const { state, dispatch } = usePlan();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [successMetric, setSuccessMetric] = useState("");
  const [category, setCategory] = useState<Category>("SVOD");
  const [urgency, setUrgency] = useState<Urgency>("medium");
  const [E, setE] = useState(1);
  const [T, setT] = useState(1);
  const [D, setD] = useState(0);
  const [targetDate, setTargetDate] = useState("");
  const [impacts, setImpacts] = useState<Record<string, number>>({});

  const suggested = useMemo(
    () => state.projects.filter((p) => p.category === category && p.status !== "delivered" && p.quarter === state.quarter),
    [state.projects, category, state.quarter]
  );

  const toggleImpact = (id: string, on: boolean) => {
    setImpacts((s) => {
      const next = { ...s };
      if (on) next[id] = 7;
      else delete next[id];
      return next;
    });
  };

  const totalDelay = Object.values(impacts).reduce((a, b) => a + b, 0);

  const submit = () => {
    if (!title.trim() || !targetDate) {
      toast.error("Title and target date required");
      return;
    }
    const id = `r${Date.now()}`;
    const now = new Date();
    const deadline = addDays(now.toISOString(), 3);
    const impactList: ImpactedProject[] = Object.entries(impacts).map(([projectId, delayDays]) => {
      const proj = state.projects.find((p) => p.id === projectId)!;
      return { projectId, delayDays, newDate: addDays(proj.newDate, delayDays) };
    });
    dispatch({
      type: "CREATE_REQUEST",
      request: {
        id, title, description: desc, successMetric, requestedBy: "Neha Verma", urgency, category,
        resources: { E, T, D }, targetDate: new Date(targetDate).toISOString(),
        impacts: impactList,
        status: "awaiting_reply", createdAt: now.toISOString(), decisionDeadline: deadline,
        quarter: state.quarter,
      },
    });
    toast(`📢 New request broadcast: ${title}`, { description: `Impacts ${impactList.length} project(s) · +${totalDelay}d total` });
    navigate(`/requests/${id}`);
  };

  return (
    <div className="container max-w-[900px] space-y-10 px-10 py-12 pb-32 animate-fade-in">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">New Ad-hoc Request</h1>
        <p className="mt-3 text-base font-bold text-neo-text/40 tracking-wide uppercase tracking-[0.1em]">Capture context and simulate impact before submitting</p>
      </header>

      <div className="space-y-10 rounded-[3rem] border-none bg-dashboard-bg p-12 shadow-neo-outset-lg micro-border">
        <div className="space-y-4">
          <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Project name</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" placeholder="e.g. Compliance: New EU Ads Disclosure" />
        </div>
        <div className="space-y-4">
          <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Description</Label>
          <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="min-h-[120px] bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl p-6 leading-relaxed" placeholder="Why is this needed?" />
        </div>
        <div className="space-y-4">
          <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Success metric impacted</Label>
          <Input value={successMetric} onChange={(e) => setSuccessMetric(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" placeholder="e.g. EU regulatory readiness" />
        </div>

        <div className="grid grid-cols-3 gap-8">
          <div className="space-y-4">
            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Category</Label>
            <Select value={category} onValueChange={(v) => { setCategory(v as Category); setImpacts({}); }}>
              <SelectTrigger className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6 transition-all"><SelectValue /></SelectTrigger>
              <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2">
                <SelectItem value="SVOD" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">SVOD</SelectItem>
                <SelectItem value="AVOD" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">AVOD</SelectItem>
                <SelectItem value="B2B" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">B2B</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-4">
            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Urgency</Label>
            <Select value={urgency} onValueChange={(v) => setUrgency(v as Urgency)}>
              <SelectTrigger className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6 transition-all"><SelectValue /></SelectTrigger>
              <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2">
                <SelectItem value="low" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">Low</SelectItem>
                <SelectItem value="medium" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">Medium</SelectItem>
                <SelectItem value="high" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-4">
            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Target date</Label>
            <Input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 rounded-[2.5rem] bg-dashboard-bg p-10 shadow-neo-inset-sm micro-border">
          {[
            { label: "Engineers", val: E, set: setE },
            { label: "Testers", val: T, set: setT },
            { label: "Designers", val: D, set: setD },
          ].map((r) => (
            <div key={r.label} className="space-y-5">
              <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-[0.15em] text-neo-text/40">
                <span>{r.label}</span>
                <span className="font-mono-num text-neo-primary text-base drop-shadow-sm">{r.val}</span>
              </div>
              <Slider value={[r.val]} max={5} step={1} onValueChange={(v) => r.set(v[0])} className="py-2" />
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="mb-4 flex items-center justify-between px-4">
            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40">
              Suggested · {category} not yet delivered
            </Label>
            {Object.keys(impacts).length > 0 && (
              <span className="rounded-full bg-concave shadow-neo-inset px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-status-adhoc">
                {Object.keys(impacts).length} impacted · +{totalDelay}d delay
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-6">
            {suggested.length === 0 && <p className="text-sm font-bold text-neo-text/30 px-4">No matching projects found.</p>}
            {suggested.map((p) => {
              const checked = impacts[p.id] !== undefined;
              const delay = impacts[p.id] ?? 0;
              const projected = checked ? addDays(p.newDate, delay) : p.newDate;
              return (
                <div key={p.id} className={cn("rounded-[2rem] border-none bg-dashboard-bg p-8 transition-all duration-500 micro-border", checked ? "shadow-neo-inset scale-[0.98]" : "shadow-neo-outset hover:scale-[1.01]")}>
                  <label className="flex cursor-pointer items-center gap-5">
                    <div className={cn("h-7 w-7 rounded-lg flex items-center justify-center transition-all", checked ? "bg-concave shadow-neo-inset text-status-adhoc" : "bg-convex shadow-neo-outset text-transparent")}>
                      <Checkbox checked={checked} onCheckedChange={(c) => toggleImpact(p.id, !!c)} className="hidden" />
                      <div className="h-2 w-2 rounded-full bg-current" />
                    </div>
                    <div className="flex-1">
                      <div className="font-black text-neo-text text-lg tracking-tight">{p.name}</div>
                      <div className="text-[11px] font-bold text-neo-text/30 uppercase tracking-widest mt-1">{p.productPoc}</div>
                    </div>
                  </label>
                  {checked && (
                    <div className="mt-8 space-y-8 animate-in fade-in slide-in-from-top-2 duration-500">
                      <div className="h-px bg-neo-shadow/10" />
                      <div className="grid grid-cols-[1fr_auto] items-center gap-10">
                        <div className="space-y-5">
                          <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-[0.15em] text-neo-text/40">
                            <span>Delay this project by</span>
                            <span className="font-mono-num text-status-adhoc text-lg drop-shadow-sm">{delay} days</span>
                          </div>
                          <Slider value={[delay]} max={45} step={1} min={0} onValueChange={(v) => setImpacts((s) => ({ ...s, [p.id]: v[0] }))} />
                        </div>
                        <div className="flex items-center gap-4 bg-concave shadow-neo-inset p-4 rounded-2xl micro-border">
                          <span className="text-[10px] font-black text-neo-text/30 line-through px-3 py-1.5 rounded-lg bg-neo-shadow/10">{fmtDate(p.newDate)}</span>
                          <ArrowRight className="h-5 w-5 text-status-adhoc animate-pulse" />
                          <span className="text-xs font-black text-status-high px-4 py-2 rounded-xl bg-convex shadow-neo-outset-sm micro-border">{fmtDate(projected)}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end gap-6 border-t border-neo-shadow/10 pt-10">
          <Button variant="ghost" onClick={() => navigate("/requests")} className="h-14 px-10 text-sm font-black text-neo-text/40 hover:text-neo-text hover:bg-concave rounded-2xl transition-all">Cancel</Button>
          <Button 
            onClick={submit} 
            className="h-14 px-12 gap-3 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-full transition-all duration-300"
          >
            Broadcast Request
          </Button>
        </div>
      </div>
    </div>
  );
}
