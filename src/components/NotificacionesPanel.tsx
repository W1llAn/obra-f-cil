/**
 * NotificacionesPanel.tsx
 * Panel modal que muestra todas las notificaciones de la aplicación.
 * Tipos de notificaciones: pagos pendientes, tareas atrasadas, inventario bajo, info.
 * Permite marcar notificaciones como leídas directamente desde el panel.
 * Las notificaciones no leídas aparecen primero, ordenadas por fecha.
 */

import { Bell, CheckCheck, AlertTriangle, DollarSign, Info, Box, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/format';
import type { Notificacion } from '@/types';

interface Props { onClose: () => void; }

// Mapeo de tipos de notificación a sus iconos correspondientes
const iconMap = {
  pago_pendiente: DollarSign,
  tarea_atrasada: AlertTriangle,
  material_bajo: Box,
  info: Info,
};

// Paleta de colores para cada tipo de notificación
const colorMap = {
  pago_pendiente: 'text-income bg-income-light',
  tarea_atrasada: 'text-amber-600 bg-amber-50',
  material_bajo: 'text-expense bg-expense-light',
  info: 'text-muted-foreground bg-muted',
};

// Componente del panel modal de notificaciones
// Muestra un listado de notificaciones ordenadas by importancia y fecha
export default function NotificacionesPanel({ onClose }: Props) {
  const { notificaciones, marcarNotificacionLeida } = useApp();
  const sorted = [...notificaciones].sort((a, b) => {
    if (!a.leida && b.leida) return -1;
    if (a.leida && !b.leida) return 1;
    return b.fecha.localeCompare(a.fecha);
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Bell size={18} className="text-foreground" />
            <h2 className="text-lg font-bold text-foreground">Notificaciones</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-muted">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {sorted.map(n => {
            const Icon = iconMap[n.tipo];
            const colorClass = colorMap[n.tipo];
            return (
              <button
                key={n.id}
                onClick={() => marcarNotificacionLeida(n.id)}
                className={`app-card text-left transition-all ${n.leida ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm font-semibold ${n.leida ? 'text-muted-foreground' : 'text-foreground'}`}>
                        {n.titulo}
                      </p>
                      {!n.leida && (
                        <div className="w-2 h-2 rounded-full bg-accent shrink-0 mt-1.5" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.mensaje}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{formatDate(n.fecha)}</p>
                  </div>
                </div>
              </button>
            );
          })}

          {notificaciones.length === 0 && (
            <div className="text-center py-12">
              <CheckCheck size={40} className="mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground text-sm">Sin notificaciones pendientes</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
