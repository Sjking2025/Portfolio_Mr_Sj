import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import { ArrowLeft, Compass } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
      <SpotlightCard className="max-w-md w-full p-8 sm:p-10 text-center space-y-6 surface-elevated">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
          <Compass className="w-7 h-7" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">Error 404</p>
          <h1 className="text-4xl font-bold font-display tracking-tight gradient-text">
            Page Not Found
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The route <code className="font-mono text-foreground bg-white/10 px-1.5 py-0.5 rounded">{location.pathname}</code> does not exist.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold shadow-lg shadow-primary/25 hover:opacity-95 transition-opacity cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return Home</span>
        </button>
      </SpotlightCard>
    </div>
  );
};

export default NotFound;
