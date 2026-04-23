import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlan } from "@/state/PlanContext";
import { Button } from "@/components/ui/button";
import { Plus, FolderKanban, ArrowRight } from "lucide-react";
import { ProjectTable } from "@/components/ProjectTable";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Projects() {
  const { state } = usePlan();
  const navigate = useNavigate();
  const [cat, setCat] = useState<string>("all");
  const [kind, setKind] = useState<string>("all");

  const list = state.projects
    .filter((p) => p.quarter === state.quarter)
    .filter((p) => cat === "all" || p.category === cat)
    .filter((p) => kind === "all" || p.kind === kind)
    .sort((a, b) => a.priority - b.priority);

  return (
    <div className="container max-w-[1400px] space-y-6 px-6 py-6">
      <header className="flex items-end justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-black tracking-tight text-neo-text drop-shadow-sm">Projects</h1>
          <p className="mt-2 text-sm font-bold text-neo-text/50">Manage planned work · {list.length} projects</p>
        </div>
        <Button 
          onClick={() => navigate("/projects/new")} 
          className="h-12 px-8 gap-2 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-full transition-all duration-300"
        >
          <Plus className="h-5 w-5 drop-shadow-sm" /> New Project
        </Button>
      </header>

      <div className="flex items-center gap-4">
        <Select value={cat} onValueChange={setCat}>
          <SelectTrigger className="h-10 w-[160px] text-sm bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-full transition-all">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2 text-neo-text">
            <SelectItem value="all" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-bold py-2">All categories</SelectItem>
            <SelectItem value="SVOD" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-bold py-2">SVOD</SelectItem>
            <SelectItem value="AVOD" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-bold py-2">AVOD</SelectItem>
            <SelectItem value="B2B" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-bold py-2">B2B</SelectItem>
          </SelectContent>
        </Select>
        <Select value={kind} onValueChange={setKind}>
          <SelectTrigger className="h-10 w-[140px] text-sm bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset border-none micro-border text-neo-text font-bold rounded-full transition-all">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-dashboard-bg border-none shadow-neo-outset-lg rounded-2xl p-2 text-neo-text">
            <SelectItem value="all" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-bold py-2">All types</SelectItem>
            <SelectItem value="planned" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-bold py-2">Planned</SelectItem>
            <SelectItem value="adhoc" className="rounded-xl focus:bg-concave focus:shadow-neo-inset focus:text-neo-primary font-bold py-2">Ad-hoc</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {list.length > 0 ? (
        <ProjectTable projects={list} />
      ) : (
        <div className="rounded-[2rem] border-none shadow-neo-inset-lg bg-dashboard-bg p-16 text-center micro-border">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-convex shadow-neo-outset mb-6 micro-border">
            <FolderKanban className="h-8 w-8 text-neo-primary drop-shadow-sm" />
          </div>
          <p className="font-display text-2xl font-black text-neo-text drop-shadow-sm">No projects yet</p>
          <p className="mt-2 text-base font-bold text-neo-text/50">Create your first planned project to get started.</p>
          <Button 
            onClick={() => navigate("/projects/new")} 
            className="mt-8 h-12 px-8 gap-2 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-full transition-all"
          >
            <Plus className="h-5 w-5 drop-shadow-sm" /> New Project <ArrowRight className="h-5 w-5 drop-shadow-sm" />
          </Button>
        </div>
      )}
    </div>
  );
}
