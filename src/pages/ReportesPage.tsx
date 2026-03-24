/**
 * ReportesPage.tsx
 * Página de reportes y análisis.
 * Muestra estadísticas y visualizaciones:
 * - Gráfico de ganancia (ingresos - egresos) por obra
 * - Gráfico circular de gastos por categoría
 * - Estadísticas de tareas (terminadas, en progreso, pendientes)
 * - Listado de deudas de clientes (pagos pendientes)
 * - Resumen financiero general (total ingresos, egresos, balance)
 * Utiliza la librería Recharts para las visualizaciones.
 */

import { useApp } from '@/context/AppContext';
import { formatMoney } from '@/lib/format';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { TrendingUp, TrendingDown, Building2, AlertCircle } from 'lucide-react';

// Colores para el gráfico circular de gastos
const COLORS_PIE = ['hsl(142, 72%, 40%)', 'hsl(4, 86%, 58%)', 'hsl(36, 96%, 54%)'];

// Componente principal de la página de reportes
export default function ReportesPage() {
  const { obras, movimientos, tareas, getTotalIngresos, getTotalEgresos } = useApp();

  // Ganancia por obra
  const gananciaData = obras.map(o => {
    const ing = movimientos.filter(m => m.obraId === o.id && m.tipo === 'ingreso').reduce((s, m) => s + m.monto, 0);
    const eg = movimientos.filter(m => m.obraId === o.id && m.tipo === 'egreso').reduce((s, m) => s + m.monto, 0);
    return {
      name: o.nombre.split(' ').slice(0, 2).join(' '),
      ingresos: ing,
      egresos: eg,
      ganancia: ing - eg,
    };
  });

  // Gastos por categoría
  const categoriaMap: Record<string, number> = {};
  movimientos.filter(m => m.tipo === 'egreso').forEach(m => {
    categoriaMap[m.categoria] = (categoriaMap[m.categoria] || 0) + m.monto;
  });
  const gastosCategData = Object.entries(categoriaMap).map(([name, value]) => ({
    name: name === 'pago_cliente' ? 'Cliente' : name.charAt(0).toUpperCase() + name.slice(1),
    value,
  }));

  // Tareas stats
  const tareaStats = [
    { name: 'Terminadas', value: tareas.filter(t => t.estado === 'terminada').length },
    { name: 'En progreso', value: tareas.filter(t => t.estado === 'en_progreso').length },
    { name: 'Pendientes', value: tareas.filter(t => t.estado === 'pendiente').length },
  ];

  const totalIngresos = getTotalIngresos();
  const totalEgresos = getTotalEgresos();
  const balance = totalIngresos - totalEgresos;

  // Deudas
  const deudasCliente = obras
    .filter(o => {
      const ing = movimientos.filter(m => m.obraId === o.id && m.tipo === 'ingreso').reduce((s, m) => s + m.monto, 0);
      return o.presupuesto - ing > 0;
    })
    .map(o => {
      const ing = movimientos.filter(m => m.obraId === o.id && m.tipo === 'ingreso').reduce((s, m) => s + m.monto, 0);
      return { obra: o.nombre, monto: o.presupuesto - ing };
    });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
      return (
        <div className="bg-card rounded-xl p-3 shadow-lg border border-border text-xs">
          <p className="font-semibold text-foreground mb-1">{label}</p>
          {payload.map((p: any) => (
            <p key={p.dataKey} style={{ color: p.fill || p.color }}>
              {p.name}: {formatMoney(p.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen page-container">
      {/* Header */}
      <div
        className="px-4 pt-12 pb-5"
        style={{ background: 'linear-gradient(135deg, hsl(215 45% 18%) 0%, hsl(215 45% 24%) 100%)' }}
      >
        <h1 className="text-2xl font-bold text-white mb-4">Reportes</h1>

        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-income font-bold text-sm">{formatMoney(totalIngresos)}</p>
            <p className="text-white/60 text-[10px]">Ingresos</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className="text-expense font-bold text-sm">{formatMoney(totalEgresos)}</p>
            <p className="text-white/60 text-[10px]">Egresos</p>
          </div>
          <div className="bg-white/10 rounded-xl p-2.5 text-center">
            <p className={`font-bold text-sm ${balance >= 0 ? 'text-income' : 'text-expense'}`}>{formatMoney(balance)}</p>
            <p className="text-white/60 text-[10px]">Balance</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Avance obras */}
        <div className="app-card">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Building2 size={15} className="text-muted-foreground" />
            Avance por obra
          </h3>
          <div className="space-y-3">
            {obras.map(o => (
              <div key={o.id}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-foreground truncate pr-2">{o.nombre.split(' ').slice(0, 3).join(' ')}</span>
                  <span className="font-bold text-foreground shrink-0">{o.avance}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${o.avance}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ganancia por obra chart */}
        <div className="app-card">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp size={15} className="text-muted-foreground" />
            Ingresos vs Egresos por obra
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={gananciaData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'hsl(215 12% 48%)' }} />
              <YAxis tick={{ fontSize: 9, fill: 'hsl(215 12% 48%)' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="ingresos" name="Ingresos" fill="hsl(142, 72%, 40%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="egresos" name="Egresos" fill="hsl(4, 86%, 58%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gastos por categoría */}
        {gastosCategData.length > 0 && (
          <div className="app-card">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <TrendingDown size={15} className="text-muted-foreground" />
              Egresos por categoría
            </h3>
            <div className="flex items-center">
              <ResponsiveContainer width="55%" height={150}>
                <PieChart>
                  <Pie data={gastosCategData} cx="50%" cy="50%" innerRadius={40} outerRadius={65}
                    dataKey="value" stroke="none">
                    {gastosCategData.map((_, i) => (
                      <Cell key={i} fill={COLORS_PIE[i % COLORS_PIE.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-1.5">
                {gastosCategData.map((d, i) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS_PIE[i % COLORS_PIE.length] }} />
                    <span className="text-xs text-muted-foreground truncate">{d.name}</span>
                    <span className="text-xs font-semibold text-foreground ml-auto shrink-0">{formatMoney(d.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tareas stats */}
        <div className="app-card">
          <h3 className="text-sm font-semibold text-foreground mb-3">Estado de tareas</h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Terminadas', val: tareaStats[0].value, color: 'text-income', bg: 'bg-income-light' },
              { label: 'En progreso', val: tareaStats[1].value, color: 'text-amber-600', bg: 'bg-amber-50' },
              { label: 'Pendientes', val: tareaStats[2].value, color: 'text-muted-foreground', bg: 'bg-muted' },
            ].map(s => (
              <div key={s.label} className={`rounded-xl p-3 text-center ${s.bg}`}>
                <p className={`text-2xl font-bold ${s.color}`}>{s.val}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Deudas por cobrar */}
        {deudasCliente.length > 0 && (
          <div className="app-card">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <AlertCircle size={15} className="text-income" />
              Deudas por cobrar
            </h3>
            {deudasCliente.map((d, i) => (
              <div key={i} className="flex justify-between items-center py-2.5 border-b border-border last:border-0">
                <p className="text-sm text-foreground truncate pr-2">{d.obra.split(' ').slice(0, 3).join(' ')}</p>
                <p className="text-income font-bold text-sm shrink-0">{formatMoney(d.monto)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
