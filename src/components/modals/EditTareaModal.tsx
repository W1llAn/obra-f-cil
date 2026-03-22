import { useState } from 'react';
import { X, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { Tarea, TareaEstado } from '@/types';

interface Props { tarea: Tarea; onClose: () => void; }

export default function EditTareaModal({ tarea, onClose }: Props) {
  const { updateTarea, deleteTarea, trabajadores } = useApp();
  const [form, setForm] = useState({
    nombre: tarea.nombre,
    descripcion: tarea.descripcion || '',
    estado: tarea.estado as TareaEstado,
    avance: tarea.avance,
    trabajadorId: tarea.trabajadorId || '',
    fecha: tarea.fecha,
  });

  const handle = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }));
  const trabPorObra = trabajadores.filter(t => t.obraId === tarea.obraId);

  const submit = () => {
    updateTarea(tarea.id, {
      nombre: form.nombre,
      descripcion: form.descripcion,
      estado: form.estado,
      avance: form.avance,
      trabajadorId: form.trabajadorId || undefined,
      fecha: form.fecha,
      fechaFin: form.estado === 'terminada' ? new Date().toISOString().slice(0, 10) : tarea.fechaFin,
    });
    onClose();
  };

  const handleDelete = () => {
    deleteTarea(tarea.id);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">Editar Tarea</h2>
          <div className="flex gap-2">
            <button onClick={handleDelete} className="p-2 rounded-xl bg-expense/10 active:bg-expense/20">
              <Trash2 size={16} className="text-expense" />
            </button>
            <button onClick={onClose} className="p-2 rounded-xl bg-muted">
              <X size={18} className="text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Nombre</label>
            <input className="field-input" value={form.nombre} onChange={e => handle('nombre', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Estado</label>
            <div className="grid grid-cols-3 gap-2">
              {(['pendiente', 'en_progreso', 'terminada'] as TareaEstado[]).map(e => (
                <button
                  key={e}
                  onClick={() => setForm(f => ({
                    ...f, estado: e,
                    avance: e === 'terminada' ? 100 : e === 'en_progreso' ? Math.max(50, f.avance) : f.avance
                  }))}
                  className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                    form.estado === e
                      ? e === 'terminada' ? 'text-income bg-income-light'
                        : e === 'en_progreso' ? 'text-amber-700 bg-amber-50'
                        : 'text-muted-foreground bg-muted border-2 border-border'
                      : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {e === 'pendiente' ? 'Pendiente' : e === 'en_progreso' ? 'En prog.' : 'Listo'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Avance: {form.avance}%</label>
            </div>
            <input type="range" min={0} max={100} value={form.avance}
              onChange={e => handle('avance', Number(e.target.value))}
              className="w-full accent-amber-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Descripción</label>
            <textarea className="field-input resize-none" rows={2} value={form.descripcion}
              onChange={e => handle('descripcion', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Responsable</label>
            <select className="field-input" value={form.trabajadorId} onChange={e => handle('trabajadorId', e.target.value)}>
              <option value="">Sin asignar</option>
              {trabPorObra.map(t => <option key={t.id} value={t.id}>{t.nombre}</option>)}
            </select>
          </div>
        </div>

        <button onClick={submit} className="btn-primary mt-5">Guardar cambios</button>
      </div>
    </div>
  );
}
