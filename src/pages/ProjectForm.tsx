import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePlan } from "@/state/PlanContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Category, Priority, Project, deriveStatus } from "@/lib/types";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

const newId = () => `p${Date.now().toString(36)}`;

export default function ProjectForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state, dispatch } = usePlan();
  const existing = id ? state.projects.find((p) => p.id === id) : undefined;

  const [name, setName] = useState(existing?.name ?? "");
  const [category, setCategory] = useState<Category>(existing?.category ?? "SVOD");
  const [businessPoc, setBusinessPoc] = useState(existing?.businessPoc ?? "");
  const [productPoc, setProductPoc] = useState(existing?.productPoc ?? "");
  const [successMetric, setSuccessMetric] = useState(existing?.successMetric ?? "");
  const [targetDate, setTargetDate] = useState(existing?.targetDate.slice(0, 10) ?? "");
  const [priority, setPriority] = useState<Priority>(existing?.priority ?? 2);
  const [E, setE] = useState(existing?.plannedResources.E ?? 2);
  const [T, setT] = useState(existing?.plannedResources.T ?? 1);
  const [D, setD] = useState(existing?.plannedResources.D ?? 1);
  const [delivered, setDelivered] = useState(existing?.status === "delivered");

  const submit = () => {
    if (!name.trim() || !targetDate || !productPoc.trim()) {
      toast.error("Name, Product POC, and target date are required");
      return;
    }
    const iso = new Date(targetDate).toISOString();
    if (existing) {
      const updated: Project = {
        ...existing, name, category, businessPoc, productPoc, successMetric, priority,
        targetDate: iso,
        plannedResources: { E, T, D },
        currentResources: existing.currentResources,
        status: deriveStatus(iso, existing.newDate, delivered),
      };
      dispatch({ type: "UPDATE_PROJECT", project: updated, actor: "Neha Verma" });
      toast.success("Project updated");
      navigate(`/projects/${existing.id}`);
    } else {
      const project: Project = {
        id: newId(), name, category, kind: "planned", businessPoc, productPoc, successMetric, priority,
        plannedResources: { E, T, D }, currentResources: { E, T, D },
        startDate: new Date().toISOString(), targetDate: iso, newDate: iso,
        status: deriveStatus(iso, iso, delivered), progress: 0,
        quarter: state.quarter, deliveryHistory: [],
      };
      dispatch({ type: "CREATE_PROJECT", project, actor: "Neha Verma" });
      toast.success("Project created");
      navigate(`/projects/${project.id}`);
    }
  };

  return (
    <div className="container max-w-[800px] space-y-10 px-10 py-12 pb-32 animate-fade-in">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">{existing ? "Edit Project" : "New Project"}</h1>
        <p className="mt-3 text-base font-bold text-neo-text/40 tracking-wide uppercase tracking-[0.1em]">Capture intent, owners, and resourcing</p>
      </header>

      <div className="space-y-10 rounded-[3rem] border-none bg-dashboard-bg p-12 shadow-neo-outset-lg micro-border">
        <div className="space-y-4">
          <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Project name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" placeholder="e.g. Personalized Hero Rail" />
        </div>

        <div className="grid grid-cols-2 gap-10">
          <div className="space-y-4">
            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Category</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
              <SelectTrigger className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6 transition-all"><SelectValue /></SelectTrigger>
              <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2">
                <SelectItem value="SVOD" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">SVOD</SelectItem>
                <SelectItem value="AVOD" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">AVOD</SelectItem>
                <SelectItem value="B2B" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">B2B</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-4">
            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Priority</Label>
            <Select value={String(priority)} onValueChange={(v) => setPriority(Number(v) as Priority)}>
              <SelectTrigger className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6 transition-all"><SelectValue /></SelectTrigger>
              <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2">
                <SelectItem value="1" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">P1 — Critical</SelectItem>
                <SelectItem value="2" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">P2 — High</SelectItem>
                <SelectItem value="3" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">P3 — Medium</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10">
          <div className="space-y-4">
            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Business POC</Label>
            <Input value={businessPoc} onChange={(e) => setBusinessPoc(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" />
          </div>
          <div className="space-y-4">
            <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Product POC</Label>
            <Input value={productPoc} onChange={(e) => setProductPoc(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" />
          </div>
        </div>

        <div className="space-y-4">
          <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Success metric</Label>
          <Input value={successMetric} onChange={(e) => setSuccessMetric(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" placeholder="e.g. +10% activation rate" />
        </div>

        <div className="space-y-4">
          <Label className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40 ml-4">Planned delivery date</Label>
          <Input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="h-14 bg-concave shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-2xl px-6" />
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
              <Slider value={[r.val]} max={6} step={1} onValueChange={(v) => r.set(v[0])} className="py-2" />
            </div>
          ))}
        </div>

        {existing && (
          <label className="flex items-center gap-4 text-sm font-black text-neo-text/60 cursor-pointer group ml-4">
            <div className={cn("h-6 w-6 rounded-lg flex items-center justify-center transition-all", delivered ? "bg-concave shadow-neo-inset text-neo-primary" : "bg-convex shadow-neo-outset text-transparent")}>
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <input type="checkbox" className="hidden" checked={delivered} onChange={(e) => setDelivered(e.target.checked)} />
            Mark project as delivered
          </label>
        )}

        <div className="flex justify-end gap-6 border-t border-neo-shadow/10 pt-10">
          <Button variant="ghost" onClick={() => navigate(-1)} className="h-14 px-10 text-sm font-black text-neo-text/40 hover:text-neo-text hover:bg-concave rounded-2xl transition-all">Cancel</Button>
          <Button 
            onClick={submit} 
            className="h-14 px-12 gap-3 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-full transition-all duration-300"
          >
            {existing ? "Save Changes" : "Create Project"}
          </Button>
        </div>
      </div>
    </div>
  );
}
