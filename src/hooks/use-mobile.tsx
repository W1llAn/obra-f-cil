/**
 * use-mobile.tsx
 * Hook personalizado para detectar si se está visualizando en dispositivo móvil.
 * Utiliza Media Queries para detectar cambios en el tamaño de pantalla.
 * Punto de corte (breakpoint): 768px
 * Retorna un boolean que indica si el viewport es menor a 768px.
 */

import * as React from "react";

// Punto de corte para considerarse "móvil"
const MOBILE_BREAKPOINT = 768;

// Hook que detecta si el dispositivo es móvil
// Cada cambio en el tamaño de ventana actualiza el estado
export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
