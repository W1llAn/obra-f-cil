// =====================================================
// TypeScript Types — ConstruApp
// =====================================================

export type ObraStatus = 'activa' | 'finalizada' | 'pausada';

export interface Obra {
  id: string;
  nombre: string;
  cliente: string;
  presupuesto: number;
  estado: ObraStatus;
  fechaInicio: string;
  fechaFin?: string;
  descripcion?: string;
  avance: number; // 0-100
  imagen?: string;
}

export type MovimientoTipo = 'ingreso' | 'egreso';
export type MovimientoCategoria = 'material' | 'trabajador' | 'herramienta' | 'transporte' | 'otro' | 'pago_cliente';

export interface Movimiento {
  id: string;
  obraId: string;
  tipo: MovimientoTipo;
  monto: number;
  categoria: MovimientoCategoria;
  fecha: string;
  descripcion: string;
  firmado?: boolean;
}

export type TrabajadorTipoPago = 'por_dia' | 'por_tarea' | 'fijo';

export interface Trabajador {
  id: string;
  nombre: string;
  especialidad: string;
  tipoPago: TrabajadorTipoPago;
  tarifaDiaria?: number;
  tarifaTarea?: number;
  obraId: string;
  activo: boolean;
}

export interface PagoTrabajador {
  id: string;
  trabajadorId: string;
  obraId: string;
  monto: number;
  fecha: string;
  tipo: TrabajadorTipoPago;
  descripcion?: string;
  tareaId?: string;
}

export type TareaEstado = 'pendiente' | 'en_progreso' | 'terminada';

export interface Tarea {
  id: string;
  obraId: string;
  nombre: string;
  descripcion?: string;
  estado: TareaEstado;
  trabajadorId?: string;
  fecha: string;
  fechaFin?: string;
  avance: number; // 0-100
}

export interface Material {
  id: string;
  nombre: string;
  unidad: string;
  cantidadDisponible: number;
  costoUnitario: number;
  categoria: string;
}

export interface UsoMaterial {
  id: string;
  materialId: string;
  obraId: string;
  cantidad: number;
  fecha: string;
  descripcion?: string;
}

export interface Notificacion {
  id: string;
  tipo: 'pago_pendiente' | 'tarea_atrasada' | 'material_bajo' | 'info';
  titulo: string;
  mensaje: string;
  fecha: string;
  leida: boolean;
  obraId?: string;
}
