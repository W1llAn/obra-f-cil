/**
 * MaterialesPage.tsx
 * Página de gestión de materiales e inventario.
 * Muestra y gestiona el inventario de construccion:
 * - Resumen de tipos de materiales, stock disponible y stock bajo
 * - Filtros por categoría de materiales
 * - Lista expandible de materiales con detalles (cantidad, costo, usos)
 * - Alertas para materiales con stock bajo
 * - Opción para registrar nuevos materiales
 * - Opción para registrar usos/consumo de materiales
 */

import { useState } from 'react';
import { Plus, Package, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatMoney, formatDate } from '@/lib/format';
import type { Material } from '@/types';
import NewMaterialModal from '@/components/modals/NewMaterialModal';
import NewUsoModal from '@/components/modals/NewUsoModal';

// Componente principal de la página de materiales
export default function MaterialesPage() {
  const { materiales, usosMateriales, obras } = useApp();
  const [showNew, setShowNew] = useState(false);
  const [showUso, setShowUso] = useState<Material | null>(null);
  const [filterCat, setFilterCat] = useState<string>('todas');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categorias = ['todas', ...Array.from(new Set(materiales.map(m => m.categoria)))];
  const filtered = materiales.filter(m => filterCat === 'todas' || m.categoria === filterCat);

  const LOW_STOCK_THRESHOLD = 20;

  const getUsosForMaterial = (matId: string) =>
    usosMateriales.filter(u => u.materialId === matId);

  return (
    <div className="min-h-screen page-container">
      {/* Header */}
      <div
        className="px-4 pt-12 pb-5"
        style={{ background: 'linear-gradient(135deg, hsl(215 45% 18%) 0%, hsl(215 45% 24%) 100%)' }}
      >
        <h1 className="text-2xl font-bold text-white mb-4">Materiales</h1>

        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-white font-bold text-xl">{materiales.length}</p>
            <p className="text-white/60 text-[10px]">Tipos</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-income font-bold text-xl">
              {materiales.filter(m => m.cantidadDisponible > LOW_STOCK_THRESHOLD).length}
            </p>
            <p className="text-white/60 text-[10px]">Stock OK</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-expense font-bold text-xl">
              {materiales.filter(m => m.cantidadDisponible <= LOW_STOCK_THRESHOLD).length}
            </p>
            <p className="text-white/60 text-[10px]">Stock bajo</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-4 no-scrollbar">
          {categorias.map(c => (
            <button
              key={c}
              onClick={() => setFilterCat(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap capitalize transition-all ${
                filterCat === c ? 'text-white' : 'bg-secondary text-muted-foreground'
              }`}
              style={filterCat === c ? { background: 'hsl(var(--primary))' } : undefined}
            >
              {c === 'todas' ? 'Todas' : c}
            </button>
          ))}
        </div>

        {/* Materials list */}
        <div className="stagger flex flex-col gap-2">
          {filtered.map(m => {
            const usos = getUsosForMaterial(m.id);
            const isLow = m.cantidadDisponible <= LOW_STOCK_THRESHOLD;
            const isExpanded = expandedId === m.id;
            const valorTotal = m.cantidadDisponible * m.costoUnitario;

            return (
              <div key={m.id} className="app-card">
                <button
                  className="w-full text-left"
                  onClick={() => setExpandedId(isExpanded ? null : m.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-foreground">{m.nombre}</h3>
                        {isLow && (
                          <AlertTriangle size={14} className="text-amber-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{m.categoria}</p>
                    </div>
                    <div className="flex items-start gap-2 shrink-0 ml-2">
                      <div className="text-right">
                        <p className={`text-base font-bold ${isLow ? 'text-expense' : 'text-foreground'}`}>
                          {m.cantidadDisponible} <span className="text-xs font-normal text-muted-foreground">{m.unidad}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">{formatMoney(m.costoUnitario)}/u</p>
                      </div>
                      {isExpanded ? <ChevronUp size={16} className="text-muted-foreground mt-1" /> : <ChevronDown size={16} className="text-muted-foreground mt-1" />}
                    </div>
                  </div>

                  {/* Stock bar */}
                  <div className="mt-2 progress-bar h-1.5">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, (m.cantidadDisponible / (m.cantidadDisponible + (usos.reduce((s, u) => s + u.cantidad, 0) || 10))) * 100)}%`,
                        background: isLow ? 'hsl(var(--expense))' : 'hsl(var(--income))',
                      }}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Valor inventario</p>
                      <p className="text-sm font-bold text-foreground">{formatMoney(valorTotal)}</p>
                    </div>

                    {usos.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-muted-foreground mb-2">Usos registrados</p>
                        {usos.slice(0, 3).map(u => {
                          const obra = obras.find(o => o.id === u.obraId);
                          return (
                            <div key={u.id} className="flex justify-between text-xs py-1.5 border-b border-border/50 last:border-0">
                              <div>
                                <span className="text-muted-foreground">{formatDate(u.fecha)}</span>
                                {obra && <span className="ml-2 text-foreground">{obra.nombre.split(' ').slice(0, 2).join(' ')}</span>}
                              </div>
                              <span className="font-semibold text-expense">-{u.cantidad} {m.unidad}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <button
                      onClick={() => setShowUso(m)}
                      className="btn-ghost text-sm py-2 w-full"
                    >
                      + Registrar uso
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <Package size={40} className="mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground text-sm">Sin materiales registrados</p>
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

      {showNew && <NewMaterialModal onClose={() => setShowNew(false)} />}
      {showUso && <NewUsoModal material={showUso} onClose={() => setShowUso(null)} />}
    </div>
  );
}
