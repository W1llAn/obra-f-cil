/**
 * App.tsx
 * Componente raíz de la aplicación.
 * Configura los providers principales: React Query, Router, Toast, Tooltip y AppContext.
 * Define todas las rutas de la aplicación y su estructura principal.
 */

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "@/context/AppContext";
import BottomNav from "@/components/BottomNav";
import ObrasPage from "./pages/ObrasPage";
import ObraDetailPage from "./pages/ObraDetailPage";
import FinanzasPage from "./pages/FinanzasPage";
import TareasPage from "./pages/TareasPage";
import MaterialesPage from "./pages/MaterialesPage";
import ReportesPage from "./pages/ReportesPage";
import NotFound from "./pages/NotFound";

// Instancia del cliente de React Query para manejar caché y sincronización de datos
const queryClient = new QueryClient();

// Componente principal que envuelve toda la aplicación con sus providers
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<><ObrasPage /><BottomNav /></>} />
            <Route path="/obras/:id" element={<ObraDetailPage />} />
            <Route path="/finanzas" element={<><FinanzasPage /><BottomNav /></>} />
            <Route path="/tareas" element={<><TareasPage /><BottomNav /></>} />
            <Route path="/materiales" element={<><MaterialesPage /><BottomNav /></>} />
            <Route path="/reportes" element={<><ReportesPage /><BottomNav /></>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
