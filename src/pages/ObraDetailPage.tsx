/**
 * ObraDetailPage.tsx
 * Página de detalles de una obra individual.
 * Muestra información completa de una obra:
 * - Título, cliente, presupuesto, estado y progreso
 * - Resumen financiero (ingresos, egresos, balance)
 * - Listado de tareas asignadas a la obra
 * - Listado de trabajadores y sus montos pagados
 * - Historial de movimientos financieros
 * Permite editar el porcentaje de avance y crear nuevos registros.
 */

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Users, ClipboardList, TrendingUp, TrendingDown,
  DollarSign, CheckCircle2, Clock, Plus, Edit3
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatMoney, formatDate } from '@/lib/format';
import type { Tarea } from '@/types';

// Componente para mostrar una fila de tarea con estado y detalles
function TareaRow({ tarea, trabajadores }: { tarea: Tarea; trabajadores: ReturnType<typeof useApp>['trabajadores'] }) {
  const trabajador = trabajadores.find(t => t.id === tarea.trabajadorId);
  const estadoClass = tarea.estado === 'terminada' ? 'status-done' : tarea.estado === 'en_progreso' ? 'status-progress' : 'status-pending';
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
      <div className={`w-2 h-2 rounded-full shrink-0 ${tarea.estado === 'terminada' ? 'bg-income' : tarea.estado === 'en_progreso' ? 'bg-amber-400' : 'bg-muted-foreground'}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{tarea.nombre}</p>
        {trabajador && <p className="text-xs text-muted-foreground">{trabajador.nombre}</p>}
      </div>
      <span className={estadoClass} style={{ fontSize: 10 }}>
        {tarea.estado === 'terminada' ? 'Listo' : tarea.estado === 'en_progreso' ? 'En prog.' : 'Pendiente'}
      </span>
    </div>
  );
}

// Componente principal que muestra los detalles de una obra seleccionada
export default function ObraDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getObraById, getMovimientosByObra, getTrabajadoresByObra, getTareasByObra,
    getTotalIngresos, getTotalEgresos, updateObra, trabajadores } = useApp();

  const obra = getObraById(id!);
  const movimientos = getMovimientosByObra(id!);
  const trabObra = getTrabajadoresByObra(id!);
  const tareasObra = getTareasByObra(id!);

  const [editAvance, setEditAvance] = useState(false);
  const [avanceTemp, setAvanceTemp] = useState(obra?.avance || 0);

  if (!obra) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <p className="text-muted-foreground">Obra no encontrada</p>
      <button className="btn-ghost px-6" onClick={() => navigate('/')}>Volver</button>
    </div>
  );

  const ingresos = getTotalIngresos(obra.id);
  const egresos = getTotalEgresos(obra.id);
  const balance = ingresos - egresos;
  const deuda = obra.presupuesto - ingresos;
  const gananciaEstimada = obra.presupuesto - egresos;

  const tareasTerminadas = tareasObra.filter(t => t.estado === 'terminada').length;
  const recentMovimientos = movimientos.slice(0, 4);

  return (
    <div className="min-h-screen page-container">
      {/* Header */}
      <div
        className="px-4 pt-10 pb-6"
        style={{ background: 'linear-gradient(135deg, hsl(215 45% 18%) 0%, hsl(215 45% 26%) 100%)' }}
      >
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-white/70 hover:text-white mb-4 active:scale-95 transition-transform"
        >
          <ArrowLeft size={18} />
          <span className="text-sm">Obras</span>
        </button>

        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={obra.estado === 'activa' ? 'status-active' : 'status-done'}>
                {obra.estado === 'activa' ? 'Activa' : 'Finalizada'}
              </span>
            </div>
            <h1 className="text-xl font-bold text-white leading-tight">{obra.nombre}</h1>
            <p className="text-white/60 text-sm mt-1">{obra.cliente}</p>
          </div>
        </div>

        {/* Avance */}
        <div className="mt-4 bg-white/10 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/80 text-sm font-medium">Avance de obra</span>
            <button
              onClick={() => setEditAvance(!editAvance)}
              className="flex items-center gap-1 text-amber-400 text-xs"
            >
              <Edit3 size={12} />
              Editar
            </button>
          </div>
          {editAvance ? (
            <div className="flex items-center gap-3">
              <input
                type="range" min={0} max={100} value={avanceTemp}
                onChange={e => setAvanceTemp(Number(e.target.value))}
                className="flex-1 accent-amber-400"
              />
              <span className="text-white font-bold text-lg w-12 text-right">{avanceTemp}%</span>
              <button
                onClick={() => { updateObra(obra.id, { avance: avanceTemp }); setEditAvance(false); }}
                className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-400 text-slate-900"
              >
                OK
              </button>
            </div>
          ) : (
            <div>
              <div className="flex justify-between text-white/60 text-xs mb-1.5">
                <span>0%</span>
                <span className="text-white font-bold text-xl">{obra.avance}%</span>
                <span>100%</span>
              </div>
              <div className="progress-bar h-3">
                <div className="progress-fill" style={{ width: `${obra.avance}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Financial cards */}
        <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Resumen financiero</h2>
        <div className="grid grid-cols-2 gap-2 mb-4 stagger">
          <div className="stat-card">
            <p className="text-xs text-muted-foreground">Ingresos</p>
            <p className="text-income text-lg font-bold">{formatMoney(ingresos)}</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-muted-foreground">Egresos</p>
            <p className="text-expense text-lg font-bold">{formatMoney(egresos)}</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-muted-foreground">Presupuesto</p>
            <p className="text-foreground text-lg font-bold">{formatMoney(obra.presupuesto)}</p>
          </div>
          <div className="stat-card">
            <p className="text-xs text-muted-foreground">Ganancia est.</p>
            <p className={`text-lg font-bold ${gananciaEstimada >= 0 ? 'text-income' : 'text-expense'}`}>
              {formatMoney(gananciaEstimada)}
            </p>
          </div>
        </div>

        {deuda > 0 && (
          <div className="app-card mb-4 flex items-center gap-3" style={{ background: 'hsl(var(--income-light))' }}>
            <div className="w-10 h-10 rounded-full bg-income/20 flex items-center justify-center shrink-0">
              <DollarSign size={18} className="text-income" />
            </div>
            <div>
              <p className="text-xs text-income font-medium">Por cobrar al cliente</p>
              <p className="text-income font-bold text-lg">{formatMoney(deuda)}</p>
            </div>
          </div>
        )}

        {/* Trabajadores */}
        <div className="app-card mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users size={16} className="text-muted-foreground" />
              <h3 className="font-semibold text-sm">Trabajadores</h3>
            </div>
            <span className="text-xs text-muted-foreground">{trabObra.length} registrados</span>
          </div>
          {trabObra.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-3">Sin trabajadores asignados</p>
          ) : (
            <div className="divide-y divide-border">
              {trabObra.map(t => (
                <div key={t.id} className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{ background: 'hsl(var(--secondary))', color: 'hsl(var(--primary))' }}>
                      {t.nombre.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.nombre}</p>
                      <p className="text-xs text-muted-foreground">{t.especialidad}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-foreground">
                      {t.tipoPago === 'por_dia' ? `${formatMoney(t.tarifaDiaria!)}/día` : `${formatMoney(t.tarifaTarea!)}/tarea`}
                    </p>
                    <p className="text-[10px] text-muted-foreground capitalize">{t.tipoPago.replace('_', ' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tareas */}
        <div className="app-card mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ClipboardList size={16} className="text-muted-foreground" />
              <h3 className="font-semibold text-sm">Tareas</h3>
            </div>
            <span className="text-xs text-muted-foreground">{tareasTerminadas}/{tareasObra.length} completadas</span>
          </div>
          {tareasObra.slice(0, 5).map(t => (
            <TareaRow key={t.id} tarea={t} trabajadores={trabajadores} />
          ))}
          {tareasObra.length > 5 && (
            <button
              className="w-full text-center text-xs text-muted-foreground pt-2"
              onClick={() => navigate('/tareas')}
            >
              Ver {tareasObra.length - 5} más →
            </button>
          )}
          {tareasObra.length === 0 && (
            <p className="text-muted-foreground text-sm text-center py-3">Sin tareas registradas</p>
          )}
        </div>

        {/* Recent movimientos */}
        <div className="app-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm">Últimos movimientos</h3>
            <button onClick={() => navigate('/finanzas')} className="text-xs" style={{ color: 'hsl(var(--accent))' }}>
              Ver todos
            </button>
          </div>
          {recentMovimientos.map(m => (
            <div key={m.id} className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${m.tipo === 'ingreso' ? 'bg-income-light' : 'bg-expense-light'}`}>
                  {m.tipo === 'ingreso'
                    ? <TrendingUp size={14} className="text-income" />
                    : <TrendingDown size={14} className="text-expense" />
                  }
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground line-clamp-1">{m.descripcion}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(m.fecha)}</p>
                </div>
              </div>
              <p className={`text-sm font-bold ${m.tipo === 'ingreso' ? 'text-income' : 'text-expense'}`}>
                {m.tipo === 'ingreso' ? '+' : '-'}{formatMoney(m.monto)}
              </p>
            </div>
          ))}
          {recentMovimientos.length === 0 && (
            <p className="text-muted-foreground text-sm text-center py-3">Sin movimientos</p>
          )}
        </div>
      </div>
    </div>
  );
}
