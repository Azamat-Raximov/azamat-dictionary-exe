import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Layout } from "@/components/layout/Layout";

import Home from "@/pages/Home";
import Word from "@/pages/Word";
import Random from "@/pages/Random";
import HistoryPage from "@/pages/History";
import FavoritesPage from "@/pages/Favorites";
import Curation from "@/pages/Curation";
import Topics from "@/pages/Topics";
import About from "@/pages/About";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/word/:id" component={Word} />
        <Route path="/random" component={Random} />
        <Route path="/history" component={HistoryPage} />
        <Route path="/favorites" component={FavoritesPage} />
        <Route path="/topics" component={Topics} />
        <Route path="/curation/:id" component={Curation} />
        <Route path="/about" component={About} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
