/**
 * FinanzasPage.tsx
 * Página de gestión financiera.
 * Muestra y gestiona todos los movimientos financieros (ingresos y egresos):
 * - Resumen de ingresos, egresos y balance total
 * - Filtros por obra y tipo de movimiento (ingreso/egreso)
 * - Tabla detallada de movimientos con categoría y fecha
 * - Opción para crear nuevos movimientos
 * - Opción para eliminar movimientos existentes
 */

import { useState } from 'react';
import { TrendingUp, TrendingDown, Plus, Filter, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatMoney, formatDate } from '@/lib/format';
import type { Movimiento } from '@/types';
import NewMovimientoModal from '@/components/modals/NewMovimientoModal';

// Mapeo de etiquetas para categorías de movimientos
const categoriaLabels: Record<Movimiento['categoria'], string> = {
  material: 'Material',
  trabajador: 'Trabajador',
  herramienta: 'Herramienta',
  transporte: 'Transporte',
  otro: 'Otro',
  pago_cliente: 'Pago cliente',
};

// Componente principal de la página de finanzas
export default function FinanzasPage() {
  const { movimientos, obras, getTotalIngresos, getTotalEgresos, deleteMovimiento } = useApp();
  const [showNew, setShowNew] = useState(false);
  const [filterObra, setFilterObra] = useState<string>('todas');
  const [filterTipo, setFilterTipo] = useState<'todos' | 'ingreso' | 'egreso'>('todos');

  const totalIngresos = getTotalIngresos(filterObra === 'todas' ? undefined : filterObra);
  const totalEgresos = getTotalEgresos(filterObra === 'todas' ? undefined : filterObra);
  const balance = totalIngresos - totalEgresos;

  const filtered = movimientos
    .filter(m => filterObra === 'todas' || m.obraId === filterObra)
    .filter(m => filterTipo === 'todos' || m.tipo === filterTipo)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));

  return (
    <div className="min-h-screen page-container">
      {/* Header */}
      <div
        className="px-4 pt-12 pb-5"
        style={{ background: 'linear-gradient(135deg, hsl(215 45% 18%) 0%, hsl(215 45% 24%) 100%)' }}
      >
        <h1 className="text-2xl font-bold text-white mb-4">Finanzas</h1>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-2 mb-0">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-white/60 text-[10px] mb-0.5">Ingresos</p>
            <p className="text-income text-base font-bold leading-tight">{formatMoney(totalIngresos)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-white/60 text-[10px] mb-0.5">Egresos</p>
            <p className="text-expense text-base font-bold leading-tight">{formatMoney(totalEgresos)}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-white/60 text-[10px] mb-0.5">Balance</p>
            <p className={`text-base font-bold leading-tight ${balance >= 0 ? 'text-income' : 'text-expense'}`}>
              {formatMoney(balance)}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-3 no-scrollbar">
          <button
            onClick={() => setFilterTipo('todos')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${filterTipo === 'todos' ? 'text-white' : 'bg-secondary text-muted-foreground'}`}
            style={filterTipo === 'todos' ? { background: 'hsl(var(--primary))' } : undefined}
          >
            Todos
          </button>
          <button
            onClick={() => setFilterTipo('ingreso')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${filterTipo === 'ingreso' ? 'text-white bg-income' : 'bg-secondary text-muted-foreground'}`}
          >
            Ingresos
          </button>
          <button
            onClick={() => setFilterTipo('egreso')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${filterTipo === 'egreso' ? 'text-white bg-expense' : 'bg-secondary text-muted-foreground'}`}
          >
            Egresos
          </button>
        </div>

        {/* Obra filter */}
        <div className="mb-4">
          <select
            value={filterObra}
            onChange={e => setFilterObra(e.target.value)}
            className="field-input text-sm"
          >
            <option value="todas">Todas las obras</option>
            {obras.map(o => (
              <option key={o.id} value={o.id}>{o.nombre}</option>
            ))}
          </select>
        </div>

        {/* Movements list */}
        <div className="stagger flex flex-col gap-2">
          {filtered.map(m => {
            const obra = obras.find(o => o.id === m.obraId);
            return (
              <div key={m.id} className="app-card">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${m.tipo === 'ingreso' ? 'bg-income-light' : 'bg-expense-light'}`}>
                    {m.tipo === 'ingreso'
                      ? <TrendingUp size={18} className="text-income" />
                      : <TrendingDown size={18} className="text-expense" />
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{m.descripcion}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={m.tipo === 'ingreso' ? 'badge-income' : 'badge-expense'}>
                        {categoriaLabels[m.categoria]}
                      </span>
                      {obra && (
                        <span className="text-[10px] text-muted-foreground truncate">{obra.nombre}</span>
                      )}
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{formatDate(m.fecha)}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <p className={`text-base font-bold ${m.tipo === 'ingreso' ? 'text-income' : 'text-expense'}`}>
                      {m.tipo === 'ingreso' ? '+' : '-'}{formatMoney(m.monto)}
                    </p>
                    <button
                      onClick={() => deleteMovimiento(m.id)}
                      className="p-1 rounded-lg bg-muted active:bg-destructive/10 transition-colors"
                    >
                      <Trash2 size={13} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <TrendingUp size={40} className="mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground text-sm">Sin movimientos registrados</p>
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

      {showNew && <NewMovimientoModal onClose={() => setShowNew(false)} />}
    </div>
  );
}
