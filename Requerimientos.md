# 📱 Sistema de Gestión de Obras de Construcción

## 1. Introducción
Este documento describe los requerimientos funcionales y no funcionales de una aplicación móvil orientada a la gestión de obras de construcción. El sistema está diseñado para trabajadores independientes o encargados de obra que requieren control sobre sus operaciones diarias.

---

## 2. Objetivo del Sistema
Proporcionar una herramienta móvil que permita:
- Gestionar múltiples obras
- Controlar ingresos, egresos y deudas
- Registrar trabajadores y pagos
- Administrar materiales con inventario
- Gestionar tareas y avance de obra
- Generar reportes simples y claros

---

## 3. Alcance
El sistema será un prototipo funcional (sin backend), operando con datos simulados o almacenamiento local, enfocado en dispositivos móviles.

---

## 4. Definiciones
- Obra: Proyecto de construcción específico
- Egreso: Salida de dinero
- Ingreso: Entrada de dinero
- Deuda: Dinero pendiente por cobrar o pagar

---

## 5. Requerimientos Funcionales

### 5.1 Gestión de Obras
- RF01: El sistema debe permitir crear, editar y eliminar obras.
- RF02: Cada obra debe incluir nombre, cliente, presupuesto y estado.
- RF03: El sistema debe mostrar un resumen por obra:
  - Dinero invertido
  - Ganancia estimada
  - Avance (%)
  - Deuda pendiente

---

### 5.2 Gestión Financiera
- RF04: El sistema debe registrar ingresos y egresos.
- RF05: Cada movimiento debe incluir:
  - Monto
  - Tipo
  - Categoría
  - Fecha
  - Descripción
- RF06: Se debe permitir adjuntar evidencia (imagen simulada).
- RF07: Se debe registrar firma (simulada).
- RF08: Mostrar resumen financiero (ingresos, egresos, balance).

---

### 5.3 Gestión de Trabajadores
- RF09: Registrar trabajadores por obra.
- RF10: Cada trabajador debe tener:
  - Nombre
  - Tipo de pago (día/tarea)
- RF11: Registrar pagos a trabajadores.
- RF12: Mantener historial de pagos.

---

### 5.4 Gestión de Tareas
- RF13: Crear tareas asociadas a una obra.
- RF14: Cada tarea debe incluir:
  - Nombre
  - Descripción
  - Fecha
  - Estado
  - Trabajador asignado
- RF15: Permitir actualizar estado de tareas.
- RF16: Visualización tipo lista o kanban.

---

### 5.5 Gestión de Materiales
- RF17: Registrar materiales con:
  - Nombre
  - Cantidad disponible
  - Costo unitario
- RF18: Registrar uso de materiales.
- RF19: Actualizar inventario automáticamente.

---

### 5.6 Reportes
- RF20: Mostrar ganancia por obra.
- RF21: Mostrar deudas (por cobrar y pagar).
- RF22: Mostrar avance de obra (%).
- RF23: Mostrar comparación de ingresos vs egresos.

---

### 5.7 Notificaciones
- RF24: Generar recordatorios de pagos pendientes.
- RF25: Generar alertas de tareas atrasadas.

---

## 6. Requerimientos No Funcionales

- RNF01: La aplicación debe ser mobile-first.
- RNF02: La interfaz debe ser simple e intuitiva.
- RNF03: Debe funcionar sin conexión a internet.
- RNF04: Uso de datos simulados o almacenamiento local.
- RNF05: Interfaz rápida y ligera.
- RNF06: Navegación mediante menú inferior (bottom tabs).

---

## 7. Restricciones
- No se implementará backend.
- No habrá autenticación en esta fase.
- No se integrarán servicios externos.

---

## 8. Criterios de Aceptación
- El usuario puede gestionar múltiples obras sin dificultad.
- Puede registrar movimientos financieros con evidencia.
- Puede visualizar reportes básicos.
- Puede usar la aplicación sin conexión.