import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { today } from '@/lib/format';

interface Props { onClose: () => void; }

export default function NewTareaModal({ onClose }: Props) {
  const { addTarea, obras, trabajadores } = useApp();
  const [form, setForm] = useState({
    obraId: obras.find(o => o.estado === 'activa')?.id || obras[0]?.id || '',
    nombre: '',
    descripcion: '',
    trabajadorId: '',
    fecha: today(),
  });

  const handle = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const trabPorObra = trabajadores.filter(t => t.obraId === form.obraId);

  const submit = () => {
    if (!form.nombre || !form.obraId) return;
    addTarea({
      obraId: form.obraId,
      nombre: form.nombre,
      descripcion: form.descripcion,
      trabajadorId: form.trabajadorId || undefined,
      fecha: form.fecha,
      estado: 'pendiente',
      avance: 0,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">Nueva Tarea</h2>
          <button onClick={onClose} className="p-2 rounded-xl bg-muted">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Obra *</label>
            <select className="field-input" value={form.obraId} onChange={e => handle('obraId', e.target.value)}>
              {obras.map(o => <option key={o.id} value={o.id}>{o.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Nombre de tarea *</label>
            <input className="field-input" placeholder="Ej. Colado losa" value={form.nombre}
              onChange={e => handle('nombre', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Descripción</label>
            <textarea className="field-input resize-none" rows={2} placeholder="Detalles de la tarea..."
              value={form.descripcion} onChange={e => handle('descripcion', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Fecha programada</label>
            <input className="field-input" type="date" value={form.fecha}
              onChange={e => handle('fecha', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Responsable (opcional)</label>
            <select className="field-input" value={form.trabajadorId} onChange={e => handle('trabajadorId', e.target.value)}>
              <option value="">Sin asignar</option>
              {trabPorObra.map(t => <option key={t.id} value={t.id}>{t.nombre}</option>)}
            </select>
          </div>
        </div>

        <button onClick={submit} className="btn-primary mt-5" disabled={!form.nombre || !form.obraId}>
          Crear Tarea
        </button>
      </div>
    </div>
  );
}
