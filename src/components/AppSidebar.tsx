import { LayoutDashboard, FolderKanban, Zap, Gavel, ScrollText, BarChart3, Sparkles } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar, SidebarHeader,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Projects", url: "/projects", icon: FolderKanban },
  { title: "Ad-hoc Requests", url: "/requests", icon: Zap },
  { title: "Decisions", url: "/decisions", icon: Gavel },
  { title: "Audit Log", url: "/audit", icon: ScrollText },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const isActive = (path: string) => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <Sidebar collapsible="icon" className="border-none bg-dashboard-bg shadow-neo-outset-lg z-50">
      <SidebarHeader className="border-b-0 pb-10 pt-10">
        <div className="flex items-center gap-5 px-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-convex shadow-neo-outset text-neo-primary micro-border transition-transform hover:scale-105 duration-300">
            <Sparkles className="h-7 w-7 drop-shadow-sm" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight ml-2">
              <span className="font-display text-2xl font-black tracking-tight text-neo-text drop-shadow-sm">PlanSync</span>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-neo-text/30 mt-1">Decision System</span>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className="text-neo-text/30 font-black tracking-[0.25em] uppercase px-10 mb-6 mt-4 text-[10px]">Workspace</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu className="px-5 space-y-5">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className={cn(
                        "transition-all duration-500 py-7 px-6 rounded-[2rem] flex items-center gap-5 micro-border",
                        isActive(item.url)
                          ? "bg-concave shadow-neo-inset text-neo-primary font-black"
                          : "bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-text/40 hover:text-neo-primary font-bold"
                      )}
                    >
                      <item.icon className={cn("h-7 w-7 transition-all", isActive(item.url) ? "drop-shadow-sm scale-110" : "scale-100")} />
                      {!collapsed && <span className="text-base tracking-wide uppercase font-black text-[13px] tracking-widest">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
