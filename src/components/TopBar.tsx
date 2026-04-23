import { Bell, Plus } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { usePlan } from "@/state/PlanContext";
import { Quarter } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";
import { fmtDateTime } from "@/lib/format";

export const TopBar = () => {
  const { state, dispatch } = usePlan();
  const navigate = useNavigate();
  const pending = state.requests.filter((r) => r.status === "awaiting_reply");

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center gap-6 bg-dashboard-bg shadow-neo-outset px-8 mb-8 micro-border">
      <SidebarTrigger className="h-12 w-12 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset rounded-full border-none micro-border text-neo-text transition-all duration-300" />
      <div className="h-8 w-px bg-neo-shadow/40 mx-2 shadow-neo-inset-sm" />
      <Select value={state.quarter} onValueChange={(v) => dispatch({ type: "SET_QUARTER", quarter: v as Quarter })}>
        <SelectTrigger className="h-12 w-[140px] bg-concave shadow-neo-inset border-none micro-border text-neo-text text-sm font-black rounded-full transition-all duration-300">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2">
          {(["Q1", "Q2", "Q3", "Q4"] as Quarter[]).map((q) => (
            <SelectItem key={q} value={q} className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-black py-2.5 transition-all">
              {q} 2025
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="ml-auto flex items-center gap-6">
        <Button 
          size="sm" 
          onClick={() => navigate("/requests/new")} 
          className="h-12 px-8 gap-2 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-full transition-all duration-300"
        >
          <Plus className="h-5 w-5 drop-shadow-sm" /> New Request
        </Button>
        <Popover>
          <PopoverTrigger asChild>
            <Button size="icon" variant="ghost" className="relative h-12 w-12 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset border-none micro-border rounded-full transition-all duration-300 text-neo-text">
              <Bell className="h-6 w-6 drop-shadow-sm" />
              {pending.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-neo-primary shadow-neo-outset-sm px-1.5 text-[10px] font-black text-white border-2 border-dashboard-bg">
                  {pending.length}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0 bg-dashboard-bg border-none shadow-neo-outset-lg rounded-[2rem] overflow-hidden">
            <div className="bg-convex border-b border-neo-shadow/20 px-6 py-4 shadow-neo-outset-sm">
              <p className="text-xs font-black uppercase tracking-widest text-neo-text/60">Notifications</p>
            </div>
            <div className="max-h-80 overflow-auto p-3">
              {pending.length === 0 && (
                <p className="px-3 py-8 text-center text-sm font-bold text-neo-text/50">All caught up ✨</p>
              )}
              {pending.map((r) => (
                <button
                  key={r.id}
                  onClick={() => navigate(`/requests/${r.id}`)}
                  className="block w-full rounded-2xl mb-2 px-5 py-4 text-left transition-all hover:bg-concave hover:shadow-neo-inset"
                >
                  <p className="text-sm font-black text-neo-text drop-shadow-sm">{r.title}</p>
                  <p className="mt-1.5 text-xs font-bold text-neo-text/50">
                    {r.requestedBy} · {fmtDateTime(r.createdAt)}
                  </p>
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        <Avatar className="h-12 w-12 shadow-neo-outset micro-border border-none">
          <AvatarFallback className="bg-concave text-neo-primary text-sm font-black shadow-neo-inset">NV</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};
