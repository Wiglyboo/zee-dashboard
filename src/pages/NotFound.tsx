import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-dashboard-bg p-6 animate-fade-in">
      <div className="max-w-[500px] w-full rounded-[3.5rem] bg-dashboard-bg p-16 shadow-neo-outset-lg text-center micro-border">
        <div className="mx-auto h-24 w-24 flex items-center justify-center rounded-full bg-convex shadow-neo-outset mb-10 micro-border animate-pulse-subtle">
          <Sparkles className="h-10 w-10 text-neo-primary drop-shadow-sm" />
        </div>
        <h1 className="font-display text-8xl font-black text-neo-text tracking-tighter drop-shadow-sm">404</h1>
        <p className="mt-4 text-2xl font-black text-neo-text/60 tracking-tight">Signal Lost</p>
        <p className="mt-3 text-sm font-bold text-neo-text/30 uppercase tracking-[0.2em] leading-relaxed">
          The requested coordinate <span className="text-neo-primary/40 underline decoration-2 underline-offset-4">{location.pathname}</span> does not exist in this sector.
        </p>
        <Button asChild className="mt-12 h-14 w-full gap-3 bg-convex shadow-neo-outset hover:bg-concave hover:shadow-neo-inset text-neo-primary font-black border-none micro-border rounded-full transition-all duration-300">
          <Link to="/">
            <ArrowLeft className="h-5 w-5" /> Return to Command Center
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
