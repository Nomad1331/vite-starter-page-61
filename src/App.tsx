import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { NecromancerUnlockPopup } from "./components/NecromancerUnlockPopup";
import Awakening from "./pages/Awakening";
import Quests from "./pages/Quests";
import Habits from "./pages/Habits";
import Gates from "./pages/Gates";
import Rewards from "./pages/Rewards";
import Customize from "./pages/Customize";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Navigation />
          <NecromancerUnlockPopup />
          <Toaster />
          <Sonner />
          <Routes>
            <Route path="/" element={<Awakening />} />
            <Route path="/quests" element={<Quests />} />
            <Route path="/habits" element={<Habits />} />
            <Route path="/gates" element={<Gates />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/customize" element={<Customize />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
