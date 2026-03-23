/**
 * TareasPage.tsx
 * Página de gestión de tareas.
 * Gestiona las actividades y etapas de todas las obras:
 * - Vista alternativa: lista o kanban (por implementar)
 * - Filtros por obra y estado de tarea (pendiente, en progreso, terminada)
 * - Tarjetas de tareas con informacián del trabajador asignado
 * - Cambio rápido de estado al hacer clic en el icono de estado
 * - Edición de tareas con modal
 * - Opción para crear nuevas tareas
 */

import { useState } from 'react';
import { Plus, CheckCircle2, Circle, Clock, GripVertical } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatDate } from '@/lib/format';
import type { Tarea, TareaEstado } from '@/types';
import NewTareaModal from '@/components/modals/NewTareaModal';
import EditTareaModal from '@/components/modals/EditTareaModal';

// Tipo para alternar entre vistas (lista o kanban)
type ViewMode = 'lista' | 'kanban';

// Configuración de estilos para cada estado de tarea
const estadoConfig = {
  pendiente: { label: 'Pendiente', color: 'text-muted-foreground', bg: 'bg-muted' },
  en_progreso: { label: 'En progreso', color: 'text-amber-700', bg: 'bg-amber-50' },
  terminada: { label: 'Terminada', color: 'text-income', bg: 'bg-income-light' },
};

// Componente individual para mostrar una tarea con opciones de edición
function TareaCard({
  tarea,
  trabajadores,
  obras,
  onUpdateEstado,
  onEdit,
}: {
  tarea: Tarea;
  trabajadores: ReturnType<typeof useApp>['trabajadores'];
  obras: ReturnType<typeof useApp>['obras'];
  onUpdateEstado: (id: string, estado: TareaEstado) => void;
  onEdit: (t: Tarea) => void;
}) {
  const trabajador = trabajadores.find(t => t.id === tarea.trabajadorId);
  const obra = obras.find(o => o.id === tarea.obraId);
  const cfg = estadoConfig[tarea.estado];

  return (
    <div className="app-card" onClick={() => onEdit(tarea)}>
      <div className="flex items-start gap-3">
        <button
          onClick={e => {
            e.stopPropagation();
            const next: TareaEstado = tarea.estado === 'pendiente' ? 'en_progreso'
              : tarea.estado === 'en_progreso' ? 'terminada' : 'pendiente';
            onUpdateEstado(tarea.id, next);
          }}
          className="mt-0.5 shrink-0 active:scale-90 transition-transform"
        >
          {tarea.estado === 'terminada'
            ? <CheckCircle2 size={22} className="text-income" />
            : tarea.estado === 'en_progreso'
              ? <Clock size={22} className="text-amber-500" />
              : <Circle size={22} className="text-muted-foreground" />
          }
        </button>

        <div className="flex-1 min-w-0">
          <p className={`text-sm font-semibold ${tarea.estado === 'terminada' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
            {tarea.nombre}
          </p>
          {tarea.descripcion && (
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{tarea.descripcion}</p>
          )}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {obra && (
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                {obra.nombre.split(' ').slice(0, 2).join(' ')}
              </span>
            )}
            {trabajador && (
              <span className="text-[10px] text-muted-foreground">👷 {trabajador.nombre}</span>
            )}
            <span className="text-[10px] text-muted-foreground">{formatDate(tarea.fecha)}</span>
          </div>

          {tarea.avance > 0 && tarea.avance < 100 && (
            <div className="mt-2">
              <div className="progress-bar h-1.5">
                <div className="progress-fill" style={{ width: `${tarea.avance}%` }} />
              </div>
            </div>
          )}
        </div>

        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${cfg.bg} ${cfg.color}`}>
          {tarea.avance > 0 && tarea.avance < 100 ? `${tarea.avance}%` : cfg.label}
        </span>
      </div>
    </div>
  );
}

export default function TareasPage() {
  const { tareas, obras, trabajadores, updateTarea } = useApp();
  const [view, setView] = useState<ViewMode>('lista');
  const [filterObra, setFilterObra] = useState<string>('todas');
  const [showNew, setShowNew] = useState(false);
  const [editTarea, setEditTarea] = useState<Tarea | null>(null);

  const filtered = tareas.filter(t => filterObra === 'todas' || t.obraId === filterObra);

  const pendientes = filtered.filter(t => t.estado === 'pendiente');
  const enProgreso = filtered.filter(t => t.estado === 'en_progreso');
  const terminadas = filtered.filter(t => t.estado === 'terminada');

  const handleUpdateEstado = (id: string, estado: TareaEstado) => {
    updateTarea(id, { estado, avance: estado === 'terminada' ? 100 : estado === 'en_progreso' ? 50 : 0 });
  };

  return (
    <div className="min-h-screen page-container">
      {/* Header */}
      <div
        className="px-4 pt-12 pb-5"
        style={{ background: 'linear-gradient(135deg, hsl(215 45% 18%) 0%, hsl(215 45% 24%) 100%)' }}
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-white">Tareas</h1>
          <div className="flex gap-1 bg-white/10 rounded-xl p-1">
            <button
              onClick={() => setView('lista')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${view === 'lista' ? 'bg-white text-slate-900' : 'text-white/70'}`}
            >
              Lista
            </button>
            <button
              onClick={() => setView('kanban')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${view === 'kanban' ? 'bg-white text-slate-900' : 'text-white/70'}`}
            >
              Kanban
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-white font-bold text-xl">{pendientes.length}</p>
            <p className="text-white/60 text-[10px]">Pendientes</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-amber-400 font-bold text-xl">{enProgreso.length}</p>
            <p className="text-white/60 text-[10px]">En progreso</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-income font-bold text-xl">{terminadas.length}</p>
            <p className="text-white/60 text-[10px]">Terminadas</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Obra filter */}
        <div className="mb-4">
          <select
            value={filterObra}
            onChange={e => setFilterObra(e.target.value)}
            className="field-input text-sm"
          >
            <option value="todas">Todas las obras</option>
            {obras.map(o => <option key={o.id} value={o.id}>{o.nombre}</option>)}
          </select>
        </div>

        {view === 'lista' ? (
          <div className="stagger flex flex-col gap-2">
            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No hay tareas registradas</p>
            )}
            {filtered.map(t => (
              <TareaCard key={t.id} tarea={t} trabajadores={trabajadores} obras={obras}
                onUpdateEstado={handleUpdateEstado} onEdit={setEditTarea} />
            ))}
          </div>
        ) : (
          // Kanban view
          <div className="space-y-4">
            {([
              { key: 'pendiente', label: 'Pendiente', items: pendientes, color: 'text-muted-foreground' },
              { key: 'en_progreso', label: 'En progreso', items: enProgreso, color: 'text-amber-600' },
              { key: 'terminada', label: 'Terminada', items: terminadas, color: 'text-income' },
            ] as { key: TareaEstado; label: string; items: Tarea[]; color: string }[]).map(col => (
              <div key={col.key} className="kanban-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-bold uppercase tracking-wide ${col.color}`}>{col.label}</span>
                  <span className="w-5 h-5 rounded-full bg-card text-[10px] font-bold flex items-center justify-center text-muted-foreground">
                    {col.items.length}
                  </span>
                </div>
                {col.items.map(t => (
                  <TareaCard key={t.id} tarea={t} trabajadores={trabajadores} obras={obras}
                    onUpdateEstado={handleUpdateEstado} onEdit={setEditTarea} />
                ))}
                {col.items.length === 0 && (
                  <p className="text-center text-muted-foreground text-xs py-4">Vacío</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowNew(true)}
        className="fixed bottom-[84px] right-4 w-14 h-14 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all z-30"
        style={{ background: 'hsl(var(--accent))', boxShadow: '0 4px 20px hsl(var(--accent) / 0.4)' }}
      >
        <Plus size={26} strokeWidth={2.5} style={{ color: 'hsl(var(--accent-foreground))' }} />
      </button>

      {showNew && <NewTareaModal onClose={() => setShowNew(false)} />}
      {editTarea && <EditTareaModal tarea={editTarea} onClose={() => setEditTarea(null)} />}
    </div>
  );
}
