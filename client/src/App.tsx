/*
 * App.tsx — Technical Ledger
 * Design: Precision Instrument Dashboard
 * Routes: / | /technical | /technical/:id | /field | /field/:id | /tools | /tools/:id | /about
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { TechnicalIndex, TechnicalArticle } from "./pages/Technical";
import { FieldIndex, FieldArticle } from "./pages/Field";
import { ToolsIndex, ToolsArticle } from "./pages/Tools";
import About from "./pages/About";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/technical" component={TechnicalIndex} />
        <Route path="/technical/:id" component={TechnicalArticle} />
        <Route path="/field" component={FieldIndex} />
        <Route path="/field/:id" component={FieldArticle} />
        <Route path="/tools" component={ToolsIndex} />
        <Route path="/tools/:id" component={ToolsArticle} />
        <Route path="/about" component={About} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
