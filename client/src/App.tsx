import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Plants from "@/pages/plants";
import CareGuide from "@/pages/care-guide";
import Articles from "@/pages/articles";
import Header from "@/components/layout/header";

function Router() {
  return (
    <div className="min-h-screen bg-stone">
      <Header />
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/plants" component={Plants} />
        <Route path="/care-guide" component={CareGuide} />
        <Route path="/articles" component={Articles} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
