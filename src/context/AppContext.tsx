/**
 * AppContext.tsx
 * Contexto global de la aplicación (React Context).
 * Gestiona y proporciona acceso centralizado a:
 * - Obras (proyectos de construcción)
 * - Movimientos financieros (ingresos y egresos)
 * - Trabajadores y sus pagos
 * - Tareas y su progreso
 * - Inventario de materiales
 * - Notificaciones
 * Implementa funciones de CRUD y cálculos financieros.
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import type {
  Obra, Movimiento, Trabajador, PagoTrabajador,
  Tarea, Material, UsoMaterial, Notificacion,
  ObraStatus, MovimientoTipo, MovimientoCategoria,
  TareaEstado
} from '../types';
import {
  mockObras, mockMovimientos, mockTrabajadores, mockPagosTrabajadores,
  mockTareas, mockMateriales, mockUsosMateriales, mockNotificaciones,
} from '../data/mockData';

// Función auxiliar para generar IDs únicos
function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

// Interfaz que define la estructura y API del contexto
// Incluye acciones (CRUD) y funciones helper para consultas
interface AppContextType {
  // Obras
  obras: Obra[];
  addObra: (data: Omit<Obra, 'id'>) => void;
  updateObra: (id: string, data: Partial<Obra>) => void;

  // Movimientos
  movimientos: Movimiento[];
  addMovimiento: (data: Omit<Movimiento, 'id'>) => void;
  deleteMovimiento: (id: string) => void;

  // Trabajadores
  trabajadores: Trabajador[];
  addTrabajador: (data: Omit<Trabajador, 'id'>) => void;
  updateTrabajador: (id: string, data: Partial<Trabajador>) => void;

  // Pagos trabajadores
  pagosTrabajadores: PagoTrabajador[];
  addPagoTrabajador: (data: Omit<PagoTrabajador, 'id'>) => void;

  // Tareas
  tareas: Tarea[];
  addTarea: (data: Omit<Tarea, 'id'>) => void;
  updateTarea: (id: string, data: Partial<Tarea>) => void;
  deleteTarea: (id: string) => void;

  // Materiales
  materiales: Material[];
  addMaterial: (data: Omit<Material, 'id'>) => void;
  updateMaterial: (id: string, data: Partial<Material>) => void;

  // Usos de materiales
  usosMateriales: UsoMaterial[];
  addUsoMaterial: (data: Omit<UsoMaterial, 'id'>) => void;

  // Notificaciones
  notificaciones: Notificacion[];
  marcarNotificacionLeida: (id: string) => void;

  // Helpers
  getObraById: (id: string) => Obra | undefined;
  getMovimientosByObra: (obraId: string) => Movimiento[];
  getTrabajadoresByObra: (obraId: string) => Trabajador[];
  getTareasByObra: (obraId: string) => Tarea[];
  getTotalIngresos: (obraId?: string) => number;
  getTotalEgresos: (obraId?: string) => number;
  getBalance: (obraId?: string) => number;
  getNotificacionesNoLeidas: () => number;
}

// Instancia del contexto
const AppContext = createContext<AppContextType | null>(null);

// Proveedor del contexto — Envuelve la aplicación y proporciona el estado global
export function AppProvider({ children }: { children: React.ReactNode }) {
  // Estado global de la aplicación
  // Inicializado con datos mock para desarrollo
  const [obras, setObras] = useState<Obra[]>(mockObras);
  const [movimientos, setMovimientos] = useState<Movimiento[]>(mockMovimientos);
  const [trabajadores, setTrabajadores] = useState<Trabajador[]>(mockTrabajadores);
  const [pagosTrabajadores, setPagosTrabajadores] = useState<PagoTrabajador[]>(mockPagosTrabajadores);
  const [tareas, setTareas] = useState<Tarea[]>(mockTareas);
  const [materiales, setMateriales] = useState<Material[]>(mockMateriales);
  const [usosMateriales, setUsosMateriales] = useState<UsoMaterial[]>(mockUsosMateriales);
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>(mockNotificaciones);

  // ============================================================
  // FUNCIONES PARA OBRAS
  // ============================================================
  const addObra = useCallback((data: Omit<Obra, 'id'>) => {
    setObras(prev => [{ ...data, id: `obra-${generateId()}` }, ...prev]);
  }, []);

  const updateObra = useCallback((id: string, data: Partial<Obra>) => {
    setObras(prev => prev.map(o => o.id === id ? { ...o, ...data } : o));
  }, []);

  // ============================================================
  // FUNCIONES PARA MOVIMIENTOS FINANCIEROS
  // ============================================================
  const addMovimiento = useCallback((data: Omit<Movimiento, 'id'>) => {
    setMovimientos(prev => [{ ...data, id: `m-${generateId()}` }, ...prev]);
  }, []);

  const deleteMovimiento = useCallback((id: string) => {
    setMovimientos(prev => prev.filter(m => m.id !== id));
  }, []);

  // ============================================================
  // FUNCIONES PARA TRABAJADORES
  // ============================================================
  const addTrabajador = useCallback((data: Omit<Trabajador, 'id'>) => {
    setTrabajadores(prev => [{ ...data, id: `t-${generateId()}` }, ...prev]);
  }, []);

  const updateTrabajador = useCallback((id: string, data: Partial<Trabajador>) => {
    setTrabajadores(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
  }, []);

  // ============================================================
  // FUNCIONES PARA PAGOS A TRABAJADORES
  // ============================================================
  const addPagoTrabajador = useCallback((data: Omit<PagoTrabajador, 'id'>) => {
    setPagosTrabajadores(prev => [{ ...data, id: `pt-${generateId()}` }, ...prev]);
    // Auto-crear movimiento de egreso
    setMovimientos(prev => [{
      id: `m-${generateId()}`,
      obraId: data.obraId,
      tipo: 'egreso',
      monto: data.monto,
      categoria: 'trabajador',
      fecha: data.fecha,
      descripcion: data.descripcion || 'Pago a trabajador',
    }, ...prev]);
  }, []);

  // ============================================================
  // FUNCIONES PARA TAREAS
  // ============================================================
  const addTarea = useCallback((data: Omit<Tarea, 'id'>) => {
    setTareas(prev => [{ ...data, id: `ta-${generateId()}` }, ...prev]);
  }, []);

  const updateTarea = useCallback((id: string, data: Partial<Tarea>) => {
    setTareas(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
  }, []);

  const deleteTarea = useCallback((id: string) => {
    setTareas(prev => prev.filter(t => t.id !== id));
  }, []);

  // ============================================================
  // FUNCIONES PARA MATERIALES
  // ============================================================
  const addMaterial = useCallback((data: Omit<Material, 'id'>) => {
    setMateriales(prev => [{ ...data, id: `mat-${generateId()}` }, ...prev]);
  }, []);

  const updateMaterial = useCallback((id: string, data: Partial<Material>) => {
    setMateriales(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
  }, []);

  // ============================================================
  // FUNCIONES PARA USOS DE MATERIALES
  // ============================================================
  const addUsoMaterial = useCallback((data: Omit<UsoMaterial, 'id'>) => {
    const id = `um-${generateId()}`;
    setUsosMateriales(prev => [{ ...data, id }, ...prev]);
    // Descontar del inventario
    setMateriales(prev =>
      prev.map(m => m.id === data.materialId
        ? { ...m, cantidadDisponible: Math.max(0, m.cantidadDisponible - data.cantidad) }
        : m
      )
    );
  }, []);

  // ============================================================
  // FUNCIONES PARA NOTIFICACIONES
  // ============================================================
  const marcarNotificacionLeida = useCallback((id: string) => {
    setNotificaciones(prev => prev.map(n => n.id === id ? { ...n, leida: true } : n));
  }, []);

  // ============================================================
  // FUNCIONES HELPER — Consultas y cálculos
  // ============================================================
  const getObraById = useCallback((id: string) => obras.find(o => o.id === id), [obras]);

  const getMovimientosByObra = useCallback(
    (obraId: string) => movimientos.filter(m => m.obraId === obraId),
    [movimientos]
  );

  const getTrabajadoresByObra = useCallback(
    (obraId: string) => trabajadores.filter(t => t.obraId === obraId),
    [trabajadores]
  );

  const getTareasByObra = useCallback(
    (obraId: string) => tareas.filter(t => t.obraId === obraId),
    [tareas]
  );

  const getTotalIngresos = useCallback((obraId?: string) => {
    return movimientos
      .filter(m => m.tipo === 'ingreso' && (!obraId || m.obraId === obraId))
      .reduce((sum, m) => sum + m.monto, 0);
  }, [movimientos]);

  const getTotalEgresos = useCallback((obraId?: string) => {
    return movimientos
      .filter(m => m.tipo === 'egreso' && (!obraId || m.obraId === obraId))
      .reduce((sum, m) => sum + m.monto, 0);
  }, [movimientos]);

  const getBalance = useCallback((obraId?: string) => {
    return getTotalIngresos(obraId) - getTotalEgresos(obraId);
  }, [getTotalIngresos, getTotalEgresos]);

  const getNotificacionesNoLeidas = useCallback(() =>
    notificaciones.filter(n => !n.leida).length,
    [notificaciones]
  );

  // Retorna el proveedor con todos los valores y funciones disponibles
  return (
    <AppContext.Provider value={{
      obras, addObra, updateObra,
      movimientos, addMovimiento, deleteMovimiento,
      trabajadores, addTrabajador, updateTrabajador,
      pagosTrabajadores, addPagoTrabajador,
      tareas, addTarea, updateTarea, deleteTarea,
      materiales, addMaterial, updateMaterial,
      usosMateriales, addUsoMaterial,
      notificaciones, marcarNotificacionLeida,
      getObraById, getMovimientosByObra, getTrabajadoresByObra, getTareasByObra,
      getTotalIngresos, getTotalEgresos, getBalance,
      getNotificacionesNoLeidas,
    }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook personalizado para acceder al contexto
// Lanza error si se usa fuera del AppProvider
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
