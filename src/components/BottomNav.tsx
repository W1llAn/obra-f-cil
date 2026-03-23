/**
 * BottomNav.tsx
 * Componente de navegación inferior (mobile-first).
 * Barra de navegación fija en la parte inferior con acceso a todas las secciones principales:
 * - Obras, Finanzas, Tareas, Materiales, Reportes
 * Resalta la sección activa con colores del sistema de diseño.
 */

import { useLocation, useNavigate } from 'react-router-dom';
import { Building2, DollarSign, ClipboardList, Package, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

// Definición de las pestañas de navegación
// Cada pestaña tiene una ruta, etiqueta e icono
const tabs = [
  { path: '/', label: 'Obras', icon: Building2 },
  { path: '/finanzas', label: 'Finanzas', icon: DollarSign },
  { path: '/tareas', label: 'Tareas', icon: ClipboardList },
  { path: '/materiales', label: 'Materiales', icon: Package },
  { path: '/reportes', label: 'Reportes', icon: BarChart3 },
];

// Componente principal de navegación
// Renderiza los botones de navegación y realiza el seguimiento de la ruta activa
export default function BottomNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40"
      style={{ height: 'var(--bottom-nav-height)', boxShadow: 'var(--shadow-nav)' }}
    >
      <div className="flex items-stretch h-full bg-card border-t border-border">
        {tabs.map(({ path, label, icon: Icon }) => {
          const isActive = path === '/'
            ? pathname === '/' || pathname.startsWith('/obras')
            : pathname.startsWith(path);

          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={cn(
                'flex-1 flex flex-col items-center justify-center gap-1 pt-1 pb-2 transition-all active:scale-95',
                isActive ? 'text-accent-foreground' : 'text-muted-foreground'
              )}
              style={{ color: isActive ? 'hsl(var(--accent))' : undefined }}
            >
              <div className={cn(
                'p-1.5 rounded-xl transition-all',
                isActive ? 'bg-accent/10' : ''
              )}>
                <Icon
                  size={isActive ? 22 : 20}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
              </div>
              <span className={cn(
                'text-[10px] leading-none font-medium',
                isActive ? 'font-semibold' : ''
              )}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
