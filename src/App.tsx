import { useEffect, useState, lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { DemoProvider } from "@/contexts/DemoContext";
import ThemeSelector from "@/components/ThemeSelector";
import CommandPalette from "@/components/CommandPalette";
import { CustomCursor } from "@/components/animations";
import { initSmoothScroll, destroySmoothScroll } from "@/lib/smooth-scroll";
import Layout from "./components/Layout";
import Hero from "./pages/Hero";
import { applyPerformanceMode } from "@/lib/performance";

// Route-level code splitting for faster initial load & TTI
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Skills = lazy(() => import("./pages/Skills"));
const Articles = lazy(() => import("./pages/Articles"));
const Profiles = lazy(() => import("./pages/Profiles"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-screen flex items-center justify-center px-4 pt-28">
    <div className="flex items-center gap-3 text-sm font-mono text-muted-foreground">
      <span className="h-2.5 w-2.5 rounded-full bg-primary animate-ping" />
      <span>Loading view...</span>
    </div>
  </div>
);

const AppContent = () => {
  const [commandOpen, setCommandOpen] = useState(false);

  // Initialize smooth scrolling and performance mode
  useEffect(() => {
    applyPerformanceMode();
    initSmoothScroll();
    return () => destroySmoothScroll();
  }, []);

  return (
    <>
      <CustomCursor />
      <BrowserRouter>
        <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
        <Layout onOpenCommandPalette={() => setCommandOpen(true)}>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Hero />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/profiles" element={<Profiles />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
        <ThemeSelector />
      </BrowserRouter>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <DemoProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <AppContent />
        </TooltipProvider>
      </DemoProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
