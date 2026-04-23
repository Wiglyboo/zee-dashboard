import { useState, useMemo } from "react";
import { usePlan } from "@/state/PlanContext";
import { KpiCard } from "@/components/KpiCard";
import { GanttTimeline } from "@/components/GanttTimeline";
import { ProjectTable } from "@/components/ProjectTable";
import { Target, Zap, CheckCircle2, AlertTriangle, GitPullRequest, Layers } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Toggle } from "@/components/ui/toggle";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as RTooltip, CartesianGrid, Legend } from "recharts";

export default function Dashboard() {
  const { state } = usePlan();
  const [cat, setCat] = useState<string>("all");
  const [impactedOnly, setImpactedOnly] = useState(false);

  const allQ = useMemo(() => state.projects.filter((p) => p.quarter === state.quarter), [state.projects, state.quarter]);

  const projects = useMemo(() => {
    return allQ
      .filter((p) => cat === "all" || p.category === cat)
      .filter((p) => !impactedOnly || (p.impactedBy && p.impactedBy.length > 0))
      .sort((a, b) => a.priority - b.priority);
  }, [allQ, cat, impactedOnly]);

  const total = allQ.length;
  const planned = allQ.filter((p) => p.kind === "planned").length;
  const delivered = allQ.filter((p) => p.status === "delivered").length;
  const onTrack = allQ.filter((p) => p.status === "on_track").length;
  const atRisk = allQ.filter((p) => p.status === "at_risk").length;
  const delayed = allQ.filter((p) => p.status === "delayed").length;
  const adhocReqs = state.requests.filter((r) => r.quarter === state.quarter).length;
  const impactedCount = allQ.filter((p) => p.impactedBy && p.impactedBy.length > 0).length;

  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);

  const donut = [
    { name: "Delivered", value: delivered, color: "hsl(var(--status-planned))" },
    { name: "On Track", value: onTrack, color: "hsl(var(--status-on-track))" },
    { name: "At Risk", value: atRisk, color: "hsl(var(--status-slight))" },
    { name: "Delayed", value: delayed, color: "hsl(var(--status-high))" },
  ].filter((d) => d.value > 0);

  const stacked = (["SVOD", "AVOD", "B2B"] as const).map((c) => {
    const inCat = allQ.filter((p) => p.category === c);
    return {
      category: c,
      Planned: inCat.filter((p) => !p.impactedBy?.length).length,
      Impacted: inCat.filter((p) => p.impactedBy?.length).length,
    };
  });

  return (
    <div className="container max-w-[1400px] space-y-16 px-10 py-12 pb-32">
      <header className="flex items-end justify-between mb-12">
        <div>
          <h1 className="font-display text-5xl font-black tracking-tight text-neo-text drop-shadow-sm">Portfolio Dashboard</h1>
          <p className="mt-3 text-base font-bold text-neo-text/40">{state.quarter} 2025 · {total} projects in flight</p>
        </div>
      </header>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard label="Planned Projects" value={planned} suffix="" icon={Layers} accent="default" />
        <KpiCard label="Delivered" value={pct(delivered)} icon={CheckCircle2} accent="success" />
        <KpiCard label="On Track" value={pct(onTrack)} icon={Target} accent="success" />
        <KpiCard label="Delayed" value={pct(delayed)} icon={AlertTriangle} accent="warning" />
        <KpiCard label="Ad-hoc Requests" value={adhocReqs} suffix="" icon={GitPullRequest} accent="adhoc" />
        <KpiCard label="Impacted Projects" value={impactedCount} suffix="" icon={Zap} accent="adhoc" />
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-10 shadow-neo-outset-lg micro-border">
          <h3 className="mb-1 text-xl font-black text-neo-text drop-shadow-sm">Delivery Health</h3>
          <p className="mb-8 text-sm font-bold text-neo-text/40">Status mix this quarter</p>
          <div className="relative h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donut} innerRadius={75} outerRadius={105} paddingAngle={6} dataKey="value" stroke="none">
                  {donut.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <RTooltip contentStyle={{ background: "#e6e9f0", border: "none", borderRadius: 24, fontSize: 14, fontWeight: "900", boxShadow: "10px 10px 20px #d1d9e6, -10px -10px 20px #ffffff" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-5xl font-black text-neo-text drop-shadow-sm">{pct(delivered)}%</span>
              <span className="text-xs font-black uppercase tracking-widest text-neo-text/30 mt-1">Delivered</span>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs font-black text-neo-text/60">
            {donut.map((d) => (
              <span key={d.name} className="flex items-center gap-2.5"><span className="h-3.5 w-3.5 rounded-full shadow-neo-inset-sm" style={{ background: d.color }} />{d.name} {d.value}</span>
            ))}
          </div>
        </div>

        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-10 shadow-neo-outset-lg micro-border lg:col-span-2">
          <h3 className="mb-1 text-xl font-black text-neo-text drop-shadow-sm">Ad-hoc Impact by Category</h3>
          <p className="mb-8 text-sm font-bold text-neo-text/40">Projects untouched vs impacted by ad-hoc</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stacked}>
                <CartesianGrid stroke="rgba(209, 217, 230, 0.5)" strokeDasharray="6 6" vertical={false} />
                <XAxis dataKey="category" stroke="#a3b1c6" fontSize={13} fontWeight="900" tickLine={false} axisLine={false} />
                <YAxis stroke="#a3b1c6" fontSize={13} fontWeight="900" tickLine={false} axisLine={false} />
                <RTooltip contentStyle={{ background: "#e6e9f0", border: "none", borderRadius: 24, fontSize: 14, fontWeight: "900", boxShadow: "10px 10px 20px #d1d9e6, -10px -10px 20px #ffffff" }} />
                <Legend wrapperStyle={{ fontSize: 13, fontWeight: "900", paddingTop: "30px" }} />
                <Bar dataKey="Planned" stackId="a" fill="hsl(var(--status-planned))" />
                <Bar dataKey="Impacted" stackId="a" fill="hsl(var(--status-adhoc))" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <GanttTimeline projects={projects} />

      <div className="flex items-center gap-8 mt-12">
        <Select value={cat} onValueChange={setCat}>
          <SelectTrigger className="h-12 w-[200px] text-sm bg-concave shadow-neo-inset border-none micro-border text-neo-text font-black rounded-full transition-all">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2 text-neo-text">
            <SelectItem value="all" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">All categories</SelectItem>
            <SelectItem value="SVOD" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">SVOD</SelectItem>
            <SelectItem value="AVOD" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">AVOD</SelectItem>
            <SelectItem value="B2B" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-3">B2B</SelectItem>
          </SelectContent>
        </Select>
        <Toggle 
          pressed={impactedOnly} 
          onPressedChange={setImpactedOnly} 
          className="h-12 px-8 text-sm font-black bg-convex shadow-neo-outset hover:bg-concave data-[state=on]:bg-concave data-[state=on]:shadow-neo-inset text-neo-text data-[state=on]:text-neo-primary border-none micro-border rounded-full transition-all duration-300"
        >
          Impacted by ad-hoc
        </Toggle>
        <span className="ml-auto text-sm font-black text-neo-text/40 font-mono-num tracking-widest uppercase">{projects.length} / {total} Total items</span>
      </div>

      {projects.length > 0 ? (
        <ProjectTable projects={projects} />
      ) : (
        <div className="rounded-[3rem] border-none shadow-neo-inset-lg bg-dashboard-bg p-24 text-center micro-border">
          <p className="font-display text-3xl font-black text-neo-text drop-shadow-sm">No projects match these filters</p>
          <p className="mt-3 text-lg font-bold text-neo-text/40">Try clearing filters to see the full quarter.</p>
        </div>
      )}
    </div>
  );
}
