/**
 * mockData.ts
 * Datos de prueba (mock data) para la aplicación.
 * Contiene datos iniciales de obras, movimientos financieros, trabajadores,
 * tareas, materiales, usos de materiales y notificaciones.
 * Se utiliza para simular una base de datos durante el desarrollo.
 */

import type {
  Obra, Movimiento, Trabajador, PagoTrabajador,
  Tarea, Material, UsoMaterial, Notificacion
} from '../types';

// ============================================================
// OBRAS — Proyectos de construcción principales
// ============================================================
export const mockObras: Obra[] = [
  {
    id: 'obra-1',
    nombre: 'Residencia Familia Torres',
    cliente: 'Carlos Torres',
    presupuesto: 850000,
    estado: 'activa',
    fechaInicio: '2025-01-10',
    descripcion: 'Casa de dos pisos, 180m², losa de fundación + estructura metálica.',
    avance: 62,
  },
  {
    id: 'obra-2',
    nombre: 'Local Comercial Av. Principal',
    cliente: 'Inversiones Méndez S.A.',
    presupuesto: 420000,
    estado: 'activa',
    fechaInicio: '2025-02-15',
    descripcion: 'Remodelación completa de local, 90m², instalaciones eléctricas y acabados.',
    avance: 35,
  },
  {
    id: 'obra-3',
    nombre: 'Ampliación Bodega Industrial',
    cliente: 'Miguel Ángel Rosas',
    presupuesto: 310000,
    estado: 'finalizada',
    fechaInicio: '2024-09-01',
    fechaFin: '2025-01-20',
    descripcion: 'Extensión de 120m² para almacenamiento.',
    avance: 100,
  },
];

// ============================================================
// MOVIMIENTOS FINANCIEROS — Ingresos y egresos por obra
// ============================================================
export const mockMovimientos: Movimiento[] = [
  {
    id: 'm-1', obraId: 'obra-1', tipo: 'ingreso', monto: 200000,
    categoria: 'pago_cliente', fecha: '2025-01-10',
    descripcion: 'Anticipo inicial del cliente (30%)', firmado: true,
  },
  {
    id: 'm-2', obraId: 'obra-1', tipo: 'ingreso', monto: 150000,
    categoria: 'pago_cliente', fecha: '2025-02-05',
    descripcion: 'Segundo pago al alcanzar cimentación', firmado: true,
  },
  {
    id: 'm-3', obraId: 'obra-1', tipo: 'egreso', monto: 48500,
    categoria: 'material', fecha: '2025-01-12',
    descripcion: 'Varilla corrugada 3/8" — 200 varillas', firmado: false,
  },
  {
    id: 'm-4', obraId: 'obra-1', tipo: 'egreso', monto: 32000,
    categoria: 'trabajador', fecha: '2025-01-20',
    descripcion: 'Pago semana 2 — cuadrilla completa (5 peones)', firmado: true,
  },
  {
    id: 'm-5', obraId: 'obra-1', tipo: 'egreso', monto: 22000,
    categoria: 'material', fecha: '2025-02-01',
    descripcion: 'Cemento 100 sacos + aditivos', firmado: false,
  },
  {
    id: 'm-6', obraId: 'obra-1', tipo: 'egreso', monto: 8500,
    categoria: 'transporte', fecha: '2025-02-10',
    descripcion: 'Flete de materiales — arena y grava', firmado: true,
  },
  {
    id: 'm-7', obraId: 'obra-2', tipo: 'ingreso', monto: 80000,
    categoria: 'pago_cliente', fecha: '2025-02-15',
    descripcion: 'Anticipo inicio obra — 30%', firmado: true,
  },
  {
    id: 'm-8', obraId: 'obra-2', tipo: 'egreso', monto: 28000,
    categoria: 'material', fecha: '2025-02-20',
    descripcion: 'Tablilla de madera + lámina drywall', firmado: false,
  },
  {
    id: 'm-9', obraId: 'obra-2', tipo: 'egreso', monto: 15000,
    categoria: 'trabajador', fecha: '2025-02-28',
    descripcion: 'Pago semana 1 — electricista + ayudante', firmado: true,
  },
  {
    id: 'm-10', obraId: 'obra-3', tipo: 'ingreso', monto: 310000,
    categoria: 'pago_cliente', fecha: '2024-09-01',
    descripcion: 'Pago total obra terminada', firmado: true,
  },
  {
    id: 'm-11', obraId: 'obra-3', tipo: 'egreso', monto: 215000,
    categoria: 'material', fecha: '2024-09-15',
    descripcion: 'Materiales totales obra bodega', firmado: true,
  },
];

// ============================================================
// TRABAJADORES — Personal asignado a las obras
// ============================================================
export const mockTrabajadores: Trabajador[] = [
  {
    id: 't-1', nombre: 'Roberto Álvarez', especialidad: 'Albañil oficial',
    tipoPago: 'por_dia', tarifaDiaria: 900, obraId: 'obra-1', activo: true,
  },
  {
    id: 't-2', nombre: 'Juan Carlos López', especialidad: 'Fierrero',
    tipoPago: 'por_dia', tarifaDiaria: 1100, obraId: 'obra-1', activo: true,
  },
  {
    id: 't-3', nombre: 'Ernesto Jiménez', especialidad: 'Peón',
    tipoPago: 'por_dia', tarifaDiaria: 650, obraId: 'obra-1', activo: true,
  },
  {
    id: 't-4', nombre: 'Miguel Soto', especialidad: 'Electricista',
    tipoPago: 'por_tarea', tarifaTarea: 3500, obraId: 'obra-2', activo: true,
  },
  {
    id: 't-5', nombre: 'Pedro Ramírez', especialidad: 'Carpintero',
    tipoPago: 'por_tarea', tarifaTarea: 2800, obraId: 'obra-2', activo: true,
  },
];

// ============================================================
// PAGOS A TRABAJADORES — Registros de remuneraciones
// ============================================================
export const mockPagosTrabajadores: PagoTrabajador[] = [
  {
    id: 'pt-1', trabajadorId: 't-1', obraId: 'obra-1',
    monto: 9000, fecha: '2025-01-20', tipo: 'por_dia',
    descripcion: '10 días de trabajo',
  },
  {
    id: 'pt-2', trabajadorId: 't-2', obraId: 'obra-1',
    monto: 11000, fecha: '2025-01-20', tipo: 'por_dia',
    descripcion: '10 días — estructura columnas',
  },
  {
    id: 'pt-3', trabajadorId: 't-4', obraId: 'obra-2',
    monto: 7000, fecha: '2025-02-28', tipo: 'por_tarea',
    descripcion: 'Instalación tablero eléctrico',
  },
];

// ============================================================
// TAREAS — Actividades y etapas de las obras
// ============================================================
export const mockTareas: Tarea[] = [
  {
    id: 'ta-1', obraId: 'obra-1', nombre: 'Trazo y nivelación',
    descripcion: 'Trazar ejes y nivelar terreno con nivel de manguera.',
    estado: 'terminada', trabajadorId: 't-1', fecha: '2025-01-11',
    fechaFin: '2025-01-13', avance: 100,
  },
  {
    id: 'ta-2', obraId: 'obra-1', nombre: 'Excavación cimentación',
    descripcion: 'Excavar zapatas y cadenas según plano estructural.',
    estado: 'terminada', trabajadorId: 't-1', fecha: '2025-01-14',
    fechaFin: '2025-01-18', avance: 100,
  },
  {
    id: 'ta-3', obraId: 'obra-1', nombre: 'Colado losa planta baja',
    descripcion: 'Armado de cimbra, habilitado de acero y colado de concreto.',
    estado: 'en_progreso', trabajadorId: 't-2', fecha: '2025-02-10', avance: 70,
  },
  {
    id: 'ta-4', obraId: 'obra-1', nombre: 'Mampostería muros planta alta',
    descripcion: 'Levantado de muros de tabique rojo recocido.',
    estado: 'pendiente', trabajadorId: 't-1', fecha: '2025-03-01', avance: 0,
  },
  {
    id: 'ta-5', obraId: 'obra-1', nombre: 'Instalación eléctrica oculta',
    descripcion: 'Ductos y cajas eléctricas antes de repellar.',
    estado: 'pendiente', fecha: '2025-03-10', avance: 0,
  },
  {
    id: 'ta-6', obraId: 'obra-2', nombre: 'Demolición muros interiores',
    descripcion: 'Derribo de divisiones existentes según plano.',
    estado: 'terminada', trabajadorId: 't-4', fecha: '2025-02-16',
    fechaFin: '2025-02-18', avance: 100,
  },
  {
    id: 'ta-7', obraId: 'obra-2', nombre: 'Instalación drywall divisiones',
    descripcion: 'Estructura metálica y paneles de yeso.',
    estado: 'en_progreso', trabajadorId: 't-5', fecha: '2025-02-20', avance: 45,
  },
  {
    id: 'ta-8', obraId: 'obra-2', nombre: 'Cableado eléctrico',
    descripcion: 'Tendido de cable calibre 12 y 14 en circuitos.',
    estado: 'pendiente', trabajadorId: 't-4', fecha: '2025-03-05', avance: 0,
  },
];

// ============================================================
// MATERIALES — Inventario de insumos de construcción
// ============================================================
export const mockMateriales: Material[] = [
  {
    id: 'mat-1', nombre: 'Cemento CPC 30', unidad: 'saco 50kg',
    cantidadDisponible: 47, costoUnitario: 220, categoria: 'Cemento y concreto',
  },
  {
    id: 'mat-2', nombre: 'Varilla corrugada 3/8"', unidad: 'pieza 6m',
    cantidadDisponible: 80, costoUnitario: 95, categoria: 'Acero',
  },
  {
    id: 'mat-3', nombre: 'Varilla corrugada 1/2"', unidad: 'pieza 6m',
    cantidadDisponible: 120, costoUnitario: 158, categoria: 'Acero',
  },
  {
    id: 'mat-4', nombre: 'Block de concreto 15x20x40', unidad: 'pieza',
    cantidadDisponible: 850, costoUnitario: 18, categoria: 'Mampostería',
  },
  {
    id: 'mat-5', nombre: 'Arena gruesa', unidad: 'm³',
    cantidadDisponible: 8, costoUnitario: 450, categoria: 'Áridos',
  },
  {
    id: 'mat-6', nombre: 'Grava 3/4"', unidad: 'm³',
    cantidadDisponible: 6, costoUnitario: 480, categoria: 'Áridos',
  },
  {
    id: 'mat-7', nombre: 'Cable THW calibre 12', unidad: 'metro',
    cantidadDisponible: 320, costoUnitario: 12, categoria: 'Eléctrico',
  },
  {
    id: 'mat-8', nombre: 'Tablaroca 1/2"', unidad: 'panel 1.22x2.44',
    cantidadDisponible: 65, costoUnitario: 185, categoria: 'Acabados',
  },
];

// ============================================================
// USOS DE MATERIALES — Consumo de inventario por obra
// ============================================================
export const mockUsosMateriales: UsoMaterial[] = [
  {
    id: 'um-1', materialId: 'mat-1', obraId: 'obra-1',
    cantidad: 53, fecha: '2025-02-01', descripcion: 'Colado cimentación',
  },
  {
    id: 'um-2', materialId: 'mat-2', obraId: 'obra-1',
    cantidad: 120, fecha: '2025-01-15', descripcion: 'Habilitado armado zapatas',
  },
  {
    id: 'um-3', materialId: 'mat-5', obraId: 'obra-1',
    cantidad: 4, fecha: '2025-02-10', descripcion: 'Mortero muros',
  },
  {
    id: 'um-4', materialId: 'mat-8', obraId: 'obra-2',
    cantidad: 35, fecha: '2025-02-22', descripcion: 'Divisiones oficina',
  },
];

// ============================================================
// NOTIFICACIONES — Alertas y eventos importantes
// ============================================================
export const mockNotificaciones: Notificacion[] = [
  {
    id: 'n-1', tipo: 'pago_pendiente',
    titulo: 'Pago pendiente de cliente',
    mensaje: 'Carlos Torres tiene un pago programado de $150,000 para esta semana.',
    fecha: '2025-03-20', leida: false, obraId: 'obra-1',
  },
  {
    id: 'n-2', tipo: 'tarea_atrasada',
    titulo: 'Tarea con retraso',
    mensaje: 'La tarea "Cableado eléctrico" en Local Comercial está próxima a vencerse.',
    fecha: '2025-03-19', leida: false, obraId: 'obra-2',
  },
  {
    id: 'n-3', tipo: 'material_bajo',
    titulo: 'Stock bajo: Arena gruesa',
    mensaje: 'Arena gruesa tiene solo 8 m³ disponibles. Considerar reabastecer.',
    fecha: '2025-03-18', leida: true,
  },
  {
    id: 'n-4', tipo: 'info',
    titulo: 'Obra finalizada',
    mensaje: 'La Ampliación Bodega Industrial fue marcada como finalizada.',
    fecha: '2025-01-20', leida: true, obraId: 'obra-3',
  },
];
