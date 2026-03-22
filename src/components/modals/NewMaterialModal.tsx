import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface Props { onClose: () => void; }

export default function NewMaterialModal({ onClose }: Props) {
  const { addMaterial } = useApp();
  const [form, setForm] = useState({
    nombre: '', unidad: '', cantidadDisponible: '', costoUnitario: '', categoria: '',
  });

  const handle = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.nombre || !form.cantidadDisponible || !form.costoUnitario) return;
    addMaterial({
      nombre: form.nombre,
      unidad: form.unidad || 'pieza',
      cantidadDisponible: Number(form.cantidadDisponible),
      costoUnitario: Number(form.costoUnitario),
      categoria: form.categoria || 'General',
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">Nuevo Material</h2>
          <button onClick={onClose} className="p-2 rounded-xl bg-muted">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Nombre *</label>
            <input className="field-input" placeholder="Ej. Cemento CPC 30" value={form.nombre}
              onChange={e => handle('nombre', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Unidad</label>
              <input className="field-input" placeholder="saco, m³, pieza" value={form.unidad}
                onChange={e => handle('unidad', e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Categoría</label>
              <input className="field-input" placeholder="Cemento, Acero..." value={form.categoria}
                onChange={e => handle('categoria', e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Cantidad *</label>
              <input className="field-input" type="number" placeholder="0" value={form.cantidadDisponible}
                onChange={e => handle('cantidadDisponible', e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Costo/unidad *</label>
              <input className="field-input" type="number" placeholder="0" value={form.costoUnitario}
                onChange={e => handle('costoUnitario', e.target.value)} />
            </div>
          </div>
        </div>

        <button onClick={submit} className="btn-primary mt-5"
          disabled={!form.nombre || !form.cantidadDisponible || !form.costoUnitario}>
          Agregar Material
        </button>
      </div>
    </div>
  );
}
