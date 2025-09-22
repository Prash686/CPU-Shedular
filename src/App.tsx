import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SchedulingProvider } from "@/contexts/SchedulingContext";

// Pages
import Dashboard from "./pages/Dashboard";
import ProcessManager from "./pages/ProcessManager";
import Simulation from "./pages/Simulation";
import Results from "./pages/Results";
import Compare from "./pages/Compare";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SchedulingProvider>
        <BrowserRouter>
          <SidebarProvider>
            <div className="flex min-h-screen w-full">
              <AppSidebar />
              <div className="flex-1 flex flex-col">
                <header className="h-12 flex items-center border-b border-border bg-card/50 backdrop-blur-sm px-4">
                  <SidebarTrigger />
                </header>
                <main className="flex-1 p-6 bg-gradient-hero overflow-auto">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/processes" element={<ProcessManager />} />
                    <Route path="/simulation" element={<Simulation />} />
                    <Route path="/results" element={<Results />} />
                    <Route path="/compare" element={<Compare />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
              </div>
            </div>
          </SidebarProvider>
        </BrowserRouter>
      </SchedulingProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
