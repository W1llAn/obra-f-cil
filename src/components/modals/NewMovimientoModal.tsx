import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { today } from '@/lib/format';
import type { MovimientoTipo, MovimientoCategoria } from '@/types';

interface Props { onClose: () => void; }

const categorias: { value: MovimientoCategoria; label: string }[] = [
  { value: 'pago_cliente', label: 'Pago del cliente' },
  { value: 'material', label: 'Material' },
  { value: 'trabajador', label: 'Trabajador' },
  { value: 'herramienta', label: 'Herramienta' },
  { value: 'transporte', label: 'Transporte' },
  { value: 'otro', label: 'Otro' },
];

export default function NewMovimientoModal({ onClose }: Props) {
  const { addMovimiento, obras } = useApp();
  const [form, setForm] = useState({
    obraId: obras[0]?.id || '',
    tipo: 'ingreso' as MovimientoTipo,
    monto: '',
    categoria: 'pago_cliente' as MovimientoCategoria,
    fecha: today(),
    descripcion: '',
  });

  const handle = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.monto || !form.descripcion || !form.obraId) return;
    addMovimiento({
      obraId: form.obraId,
      tipo: form.tipo,
      monto: Number(form.monto),
      categoria: form.tipo === 'ingreso' ? 'pago_cliente' : form.categoria,
      fecha: form.fecha,
      descripcion: form.descripcion,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-foreground">Nuevo Movimiento</h2>
          <button onClick={onClose} className="p-2 rounded-xl bg-muted active:bg-secondary">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        {/* Type selector */}
        <div className="flex gap-2 mb-4 p-1 bg-muted rounded-xl">
          <button
            onClick={() => setForm(f => ({ ...f, tipo: 'ingreso', categoria: 'pago_cliente' }))}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${form.tipo === 'ingreso' ? 'text-income shadow-sm' : 'text-muted-foreground'}`}
            style={form.tipo === 'ingreso' ? { background: 'hsl(var(--income-light))' } : undefined}
          >
            + Ingreso
          </button>
          <button
            onClick={() => setForm(f => ({ ...f, tipo: 'egreso', categoria: 'material' }))}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${form.tipo === 'egreso' ? 'text-expense shadow-sm' : 'text-muted-foreground'}`}
            style={form.tipo === 'egreso' ? { background: 'hsl(var(--expense-light))' } : undefined}
          >
            - Egreso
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
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Monto *</label>
            <input className="field-input text-lg font-semibold" type="number" placeholder="0.00" value={form.monto}
              onChange={e => handle('monto', e.target.value)} />
          </div>
          {form.tipo === 'egreso' && (
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Categoría</label>
              <select className="field-input" value={form.categoria}
                onChange={e => handle('categoria', e.target.value as MovimientoCategoria)}>
                {categorias.filter(c => c.value !== 'pago_cliente').map(c =>
                  <option key={c.value} value={c.value}>{c.label}</option>
                )}
              </select>
            </div>
          )}
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Fecha</label>
            <input className="field-input" type="date" value={form.fecha}
              onChange={e => handle('fecha', e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-1.5">Descripción *</label>
            <input className="field-input" placeholder="Detalle del movimiento" value={form.descripcion}
              onChange={e => handle('descripcion', e.target.value)} />
          </div>
        </div>

        <button onClick={submit} className="btn-primary mt-5"
          disabled={!form.monto || !form.descripcion || !form.obraId}>
          Registrar {form.tipo === 'ingreso' ? 'Ingreso' : 'Egreso'}
        </button>
      </div>
    </div>
  );
}
