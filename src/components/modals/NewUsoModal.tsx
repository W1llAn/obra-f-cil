import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { today } from '@/lib/format';
import type { Material } from '@/types';

interface Props { material: Material; onClose: () => void; }

export default function NewUsoModal({ material, onClose }: Props) {
  const { addUsoMaterial, obras } = useApp();
  const [form, setForm] = useState({
    obraId: obras.find(o => o.estado === 'activa')?.id || obras[0]?.id || '',
    cantidad: '',
    fecha: today(),
    descripcion: '',
  });

  const handle = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const cantidadNum = Number(form.cantidad);
  const excede = cantidadNum > material.cantidadDisponible;

  const submit = () => {
    if (!form.cantidad || !form.obraId || excede) return;
    addUsoMaterial({
      materialId: material.id,
      obraId: form.obraId,
      cantidad: cantidadNum,
      fecha: form.fecha,
      descripcion: form.descripcion,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">Registrar Uso</h2>
          <button onClick={onClose} className="p-2 rounded-xl bg-muted">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        <div className="app-card mb-4" style={{ background: 'hsl(var(--secondary))' }}>
          <p className="text-xs text-muted-foreground mb-0.5">Material seleccionado</p>
          <p className="font-semibold text-foreground">{material.nombre}</p>
          <p className="text-sm text-muted-foreground mt-0.5">
            Disponible: <span className="font-bold text-foreground">{material.cantidadDisponible} {material.unidad}</span>
          </p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Obra *</label>
            <select className="field-input" value={form.obraId} onChange={e => handle('obraId', e.target.value)}>
              {obras.map(o => <option key={o.id} value={o.id}>{o.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">
              Cantidad usada * ({material.unidad})
            </label>
            <input className={`field-input ${excede ? 'border-expense' : ''}`}
              type="number" placeholder="0" value={form.cantidad}
              onChange={e => handle('cantidad', e.target.value)} />
            {excede && <p className="text-xs text-expense mt-1">Excede el stock disponible</p>}
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Fecha</label>
            <input className="field-input" type="date" value={form.fecha}
              onChange={e => handle('fecha', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Descripción (opcional)</label>
            <input className="field-input" placeholder="¿Para qué se usó?" value={form.descripcion}
              onChange={e => handle('descripcion', e.target.value)} />
          </div>
        </div>

        <button onClick={submit} className="btn-primary mt-5"
          disabled={!form.cantidad || excede || !form.obraId}>
          Registrar uso
        </button>
      </div>
    </div>
  );
}
