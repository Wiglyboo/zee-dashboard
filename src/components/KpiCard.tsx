import { ArrowDown, ArrowUp, LucideIcon } from "lucide-react";
import { Counter } from "./Counter";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: number;
  suffix?: string;
  delta?: number;
  icon: LucideIcon;
  accent?: "default" | "success" | "warning" | "adhoc";
}

const accentMap = {
  default: "from-accent/15 to-transparent text-accent",
  success: "from-status-on-track/15 to-transparent text-status-on-track",
  warning: "from-status-slight/15 to-transparent text-status-slight",
  adhoc: "from-status-adhoc/15 to-transparent text-status-adhoc",
};

export const KpiCard = ({ label, value, suffix = "%", delta, icon: Icon, accent = "default" }: Props) => {
  const positive = (delta ?? 0) >= 0;
  return (
    <div className="group relative rounded-[2rem] bg-card p-8 shadow-neo-outset hover:shadow-neo-outset-lg transition-all duration-300 micro-border">
      <div className="relative flex items-start justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-black uppercase tracking-widest text-neo-text/50">{label}</p>
          <p className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">
            <Counter value={value} suffix={suffix} />
          </p>
          {delta !== undefined && (
            <div className={cn("mt-1 flex items-center gap-1.5 text-xs font-bold", positive ? "text-neo-primary" : "text-destructive")}>
              {positive ? <ArrowUp className="h-4 w-4 drop-shadow-sm" /> : <ArrowDown className="h-4 w-4 drop-shadow-sm" />}
              <span className="font-mono-num">{Math.abs(delta)}%</span>
              <span className="text-neo-text/40 font-bold">vs last quarter</span>
            </div>
          )}
        </div>
        <div className={cn("rounded-full p-5 shadow-neo-inset bg-dashboard-bg flex items-center justify-center micro-border", accent === "default" ? "text-neo-primary" : accentMap[accent].split(" ").pop())}>
          <Icon className="h-6 w-6 drop-shadow-sm" />
        </div>
      </div>
    </div>
  );
};
