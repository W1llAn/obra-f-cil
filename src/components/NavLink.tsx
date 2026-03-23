/**
 * NavLink.tsx
 * Componente de enlace de navegación personalizado.
 * Wrapper del NavLink de React Router que extiende su funcionalidad
 * permitiendo clases CSS personalizadas para estados activos y pendientes.
 * Compatible con forwardRef para integración con formularios.
 */

import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

// Interfaz extendida que añade soporte para clases de estilos personalizadas
interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
}

// Componente NavLink mejorado con soporte para className personalizado
// Utiliza forwardRef para permitir referencias directas al elemento ancla
const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className, activeClassName, pendingClassName, to, ...props }, ref) => {
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) =>
          cn(className, isActive && activeClassName, isPending && pendingClassName)
        }
        {...props}
      />
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
