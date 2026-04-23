import { usePlan } from "@/state/PlanContext";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, CartesianGrid } from "recharts";

export default function Analytics() {
  const { state } = usePlan();
  const projects = state.projects.filter((p) => p.quarter === state.quarter);
  const delivered = projects.filter((p) => p.status === "delivered").length;
  const remaining = projects.length - delivered;
  const adhoc = projects.filter((p) => p.kind === "adhoc").length;
  const planned = projects.length - adhoc;

  const donutData = [
    { name: "Delivered", value: delivered, color: "hsl(var(--status-on-track))" },
    { name: "Remaining", value: remaining, color: "hsl(var(--muted))" },
  ];

  const stackedData = (["Q1", "Q2", "Q3", "Q4"] as const).map((q) => ({
    quarter: q,
    Planned: q === state.quarter ? planned : Math.round(8 + Math.random() * 4),
    Adhoc: q === state.quarter ? adhoc : Math.round(2 + Math.random() * 3),
  }));

  const lineData = ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7", "Wk 8"].map((w, i) => ({
    week: w,
    delay: Math.round(2 + Math.sin(i / 2) * 3 + i * 0.4),
  }));

  const leaders = [...projects].sort((a, b) => (b.impactedBy?.length ?? 0) - (a.impactedBy?.length ?? 0)).slice(0, 5);

  return (
    <div className="container max-w-[1300px] space-y-10 px-10 py-12 pb-32 animate-fade-in">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">System Analytics</h1>
        <p className="mt-3 text-base font-bold text-neo-text/40 tracking-wide uppercase tracking-[0.1em]">Trends across planning, delivery velocity, and ad-hoc friction</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border flex flex-col items-center">
          <div className="w-full mb-6">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40">Planned vs Delivered</h3>
            <p className="text-xs font-bold text-neo-text/20 mt-1">{state.quarter} 2025 Cycle</p>
          </div>
          <div className="relative h-56 w-full bg-concave shadow-neo-inset rounded-[2rem] p-4 micro-border flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donutData} innerRadius={60} outerRadius={85} paddingAngle={4} dataKey="value" stroke="none">
                  {donutData.map((d, i) => <Cell key={i} fill={d.color} className="drop-shadow-md" />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-4xl font-black text-neo-text tracking-tighter drop-shadow-sm">{Math.round((delivered / Math.max(projects.length, 1)) * 100)}%</span>
              <span className="text-[9px] font-black uppercase tracking-widest text-neo-text/30 mt-1">Throughput</span>
            </div>
          </div>
        </div>

        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border lg:col-span-2">
          <div className="mb-6">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40">Quarterly Mix Intensity</h3>
            <p className="text-xs font-bold text-neo-text/20 mt-1">Relative volume of planned vs reactive work</p>
          </div>
          <div className="h-56 bg-concave shadow-neo-inset rounded-[2rem] p-8 micro-border">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stackedData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#d1d9e6" strokeDasharray="3 3" vertical={false} strokeOpacity={0.2} />
                <XAxis dataKey="quarter" axisLine={false} tickLine={false} tick={{ fill: "#8a95a8", fontSize: 10, fontWeight: 900 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8a95a8", fontSize: 10, fontWeight: 900 }} />
                <Tooltip cursor={{ fill: "rgba(138, 112, 214, 0.05)" }} contentStyle={{ background: "#e6e9f0", border: "none", boxShadow: "5px 5px 15px #d1d9e6, -5px -5px 15px #ffffff", borderRadius: "1rem", fontSize: 11, fontWeight: 900 }} />
                <Bar dataKey="Planned" stackId="a" fill="#8a70d6" radius={[0, 0, 0, 0]} barSize={40} />
                <Bar dataKey="Adhoc" stackId="a" fill="#eb4899" radius={[10, 10, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border lg:col-span-2">
          <div className="mb-6">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40">Planning Variance Velocity</h3>
            <p className="text-xs font-bold text-neo-text/20 mt-1">Average days slipped per project tracking over time</p>
          </div>
          <div className="h-64 bg-concave shadow-neo-inset rounded-[2rem] p-8 micro-border">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#d1d9e6" strokeDasharray="3 3" vertical={false} strokeOpacity={0.2} />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "#8a95a8", fontSize: 10, fontWeight: 900 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8a95a8", fontSize: 10, fontWeight: 900 }} />
                <Tooltip contentStyle={{ background: "#e6e9f0", border: "none", boxShadow: "5px 5px 15px #d1d9e6, -5px -5px 15px #ffffff", borderRadius: "1rem", fontSize: 11, fontWeight: 900 }} />
                <Line type="monotone" dataKey="delay" stroke="#8a70d6" strokeWidth={5} dot={{ fill: "#8a70d6", r: 4, strokeWidth: 4, stroke: "#ffffff" }} activeDot={{ r: 8, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[2.5rem] border-none bg-dashboard-bg p-8 shadow-neo-outset micro-border">
          <div className="mb-6">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/40">Friction Leaderboard</h3>
            <p className="text-xs font-bold text-neo-text/20 mt-1">Projects most impacted by ad-hoc shifts</p>
          </div>
          <div className="space-y-4">
            {leaders.map((p, i) => (
              <div key={p.id} className="flex items-center gap-4 rounded-2xl bg-concave shadow-neo-inset p-4 transition-all hover:scale-[1.02] micro-border group">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-convex shadow-neo-outset-sm text-[11px] font-black text-neo-text/40 group-hover:text-neo-primary transition-colors">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black text-neo-text tracking-tight">{p.name}</p>
                  <p className="text-[10px] font-bold text-neo-text/20 uppercase tracking-widest mt-0.5">{p.category}</p>
                </div>
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-convex shadow-neo-outset-sm micro-border">
                  <span className="text-sm font-black text-neo-primary font-mono-num drop-shadow-sm">
                    {p.impactedBy?.length ?? 0}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
