/**
 * ObrasPage.tsx
 * Página principal que lista todas las obras (proyectos de construcción).
 * Muestra:
 * - Resumen de ingresos, egresos y balance total
 * - Listado de obras con filtros por estado (todas, activa, finalizada)
 * - Opción para crear nuevas obras
 * - Panel de notificaciones con contador de no leídas
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ChevronRight, HardHat, Bell, Building2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatMoney } from '@/lib/format';
import type { Obra } from '@/types';
import NewObraModal from '@/components/modals/NewObraModal';
import NotificacionesPanel from '@/components/NotificacionesPanel';

// Componente para mostrar Estado de las obras con estilos específicos
function StatusBadge({ estado }: { estado: Obra['estado'] }) {
  if (estado === 'activa') return <span className="status-active">Activa</span>;
  if (estado === 'finalizada') return <span className="status-done">Finalizada</span>;
  return <span className="status-progress">Pausada</span>;
}

// Componente principal que muestra el listado de obras
export default function ObrasPage() {
  const navigate = useNavigate();
  const { obras, getTotalIngresos, getTotalEgresos, getNotificacionesNoLeidas } = useApp();
  const [showNew, setShowNew] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [filter, setFilter] = useState<'todas' | 'activa' | 'finalizada'>('todas');

  const filtered = obras.filter(o => filter === 'todas' || o.estado === filter);
  const noLeidas = getNotificacionesNoLeidas();
  const totalIngresos = getTotalIngresos();
  const totalEgresos = getTotalEgresos();

  return (
    <div className="min-h-screen page-container">
      {/* Header */}
      <div
        className="px-4 pt-12 pb-6"
        style={{ background: 'linear-gradient(135deg, hsl(215 45% 18%) 0%, hsl(215 45% 24%) 100%)' }}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <HardHat size={18} className="text-amber-400" />
              <span className="text-amber-400 text-sm font-medium">ConstruApp</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Mis Obras</h1>
            <p className="text-white/60 text-sm">{obras.filter(o => o.estado === 'activa').length} obras activas</p>
          </div>
          <button
            onClick={() => setShowNotif(true)}
            className="relative p-2.5 rounded-xl bg-white/10 active:bg-white/20 transition-colors"
          >
            <Bell size={20} className="text-white" />
            {noLeidas > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                style={{ background: 'hsl(var(--expense))' }}>
                {noLeidas}
              </span>
            )}
          </button>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-white/60 text-xs mb-0.5">Ingresos</p>
            <p className="text-income text-sm font-bold">{formatMoney(totalIngresos)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-white/60 text-xs mb-0.5">Egresos</p>
            <p className="text-expense text-sm font-bold">{formatMoney(totalEgresos)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-white/60 text-xs mb-0.5">Balance</p>
            <p className={`text-sm font-bold ${totalIngresos - totalEgresos >= 0 ? 'text-income' : 'text-expense'}`}>
              {formatMoney(totalIngresos - totalEgresos)}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Filter tabs */}
        <div className="flex gap-2 mb-4">
          {(['todas', 'activa', 'finalizada'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all capitalize ${
                filter === f
                  ? 'text-white shadow-sm'
                  : 'bg-secondary text-muted-foreground'
              }`}
              style={filter === f ? { background: 'hsl(var(--primary))' } : undefined}
            >
              {f === 'todas' ? 'Todas' : f === 'activa' ? 'Activas' : 'Finalizadas'}
            </button>
          ))}
        </div>

        {/* Obras list */}
        <div className="stagger flex flex-col gap-3">
          {filtered.map(obra => {
            const ingresos = getTotalIngresos(obra.id);
            const egresos = getTotalEgresos(obra.id);
            const deuda = obra.presupuesto - ingresos;

            return (
              <button
                key={obra.id}
                onClick={() => navigate(`/obras/${obra.id}`)}
                className="app-card text-left w-full"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0 pr-2">
                    <h3 className="font-semibold text-foreground text-base leading-tight truncate">
                      {obra.nombre}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-0.5">{obra.cliente}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge estado={obra.estado} />
                    <ChevronRight size={16} className="text-muted-foreground" />
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Avance</span>
                    <span className="font-semibold text-foreground">{obra.avance}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${obra.avance}%` }} />
                  </div>
                </div>

                {/* Financial summary */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
                  <div>
                    <p className="text-[10px] text-muted-foreground">Presupuesto</p>
                    <p className="text-xs font-semibold text-foreground">{formatMoney(obra.presupuesto)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground">Invertido</p>
                    <p className="text-xs font-semibold text-expense">{formatMoney(egresos)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground">Por cobrar</p>
                    <p className={`text-xs font-semibold ${deuda > 0 ? 'text-income' : 'text-muted-foreground'}`}>
                      {formatMoney(Math.max(0, deuda))}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <Building2 size={40} className="mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground text-sm">No hay obras en esta categoría</p>
            </div>
          )}
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowNew(true)}
        className="fixed bottom-[84px] right-4 w-14 h-14 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all z-30"
        style={{ background: 'hsl(var(--accent))', boxShadow: '0 4px 20px hsl(var(--accent) / 0.4)' }}
      >
        <Plus size={26} strokeWidth={2.5} style={{ color: 'hsl(var(--accent-foreground))' }} />
      </button>

      {showNew && <NewObraModal onClose={() => setShowNew(false)} />}
      {showNotif && <NotificacionesPanel onClose={() => setShowNotif(false)} />}
    </div>
  );
}
