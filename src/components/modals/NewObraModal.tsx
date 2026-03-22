import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { today } from '@/lib/format';
import type { ObraStatus } from '@/types';

interface Props { onClose: () => void; }

export default function NewObraModal({ onClose }: Props) {
  const { addObra } = useApp();
  const [form, setForm] = useState({
    nombre: '', cliente: '', presupuesto: '', estado: 'activa' as ObraStatus,
    fechaInicio: today(), descripcion: '',
  });

  const handle = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.nombre || !form.cliente || !form.presupuesto) return;
    addObra({
      nombre: form.nombre,
      cliente: form.cliente,
      presupuesto: Number(form.presupuesto),
      estado: form.estado,
      fechaInicio: form.fechaInicio,
      descripcion: form.descripcion,
      avance: 0,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">Nueva Obra</h2>
          <button onClick={onClose} className="p-2 rounded-xl bg-muted active:bg-secondary">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">
              Nombre de la obra *
            </label>
            <input className="field-input" placeholder="Ej. Residencia Pérez" value={form.nombre}
              onChange={e => handle('nombre', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">
              Cliente *
            </label>
            <input className="field-input" placeholder="Nombre del cliente" value={form.cliente}
              onChange={e => handle('cliente', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">
              Presupuesto estimado *
            </label>
            <input className="field-input" type="number" placeholder="0" value={form.presupuesto}
              onChange={e => handle('presupuesto', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">
              Fecha de inicio
            </label>
            <input className="field-input" type="date" value={form.fechaInicio}
              onChange={e => handle('fechaInicio', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">
              Estado
            </label>
            <select className="field-input" value={form.estado}
              onChange={e => handle('estado', e.target.value as ObraStatus)}>
              <option value="activa">Activa</option>
              <option value="pausada">Pausada</option>
              <option value="finalizada">Finalizada</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">
              Descripción
            </label>
            <textarea className="field-input resize-none" rows={3} placeholder="Descripción breve de la obra..."
              value={form.descripcion} onChange={e => handle('descripcion', e.target.value)} />
          </div>
        </div>

        <button onClick={submit} className="btn-primary mt-5"
          disabled={!form.nombre || !form.cliente || !form.presupuesto}>
          Crear Obra
        </button>
      </div>
    </div>
  );
}
